"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { sendWhatsAppMessage } from "@/lib/whatsapp";
import { unstable_cache, revalidateTag } from "next/cache";

export async function autoExpireMembers(gymId) {
  try {
    const today = new Date();
    await prisma.member.updateMany({
      where: {
        gymId,
        status: "ACTIVE",
        deletedAt: null,
        endDate: {
          lt: today,
        },
      },
      data: {
        status: "EXPIRED",
      },
    });
  } catch (error) {
    console.error("autoExpireMembers error:", error);
  }
}

export async function getMembers(
  page = 1,
  limit = 10,
  search = "",
  statusFilter = "ALL",
  genderFilter = "ALL",
  branchFilter = "ALL"
) {
  try {
    const admin = await verifyAuth();

    // Automatically check and update expired members
    await autoExpireMembers(admin.id);

    // تحديد الفرع المطلوب:
    // إذا كان المستخدم أدمن فرع -> تقييده بفرعه دائماً
    // إذا كان سوبر أدمن -> فلترة بالفرع إذا اختار فرع محدد، أو جلب الكل (بما فيهم من ليس لديهم فرع) إذا اختار "ALL"
    const effectiveBranchId =
      admin.role === "BRANCH_ADMIN"
        ? admin.branchId
        : branchFilter &&
          branchFilter !== "ALL" &&
          branchFilter !== 0 &&
          branchFilter !== "0"
        ? branchFilter
        : null;

    // Build conditional query filters
    const where = {
      gymId: admin.id,
      deletedAt: null,
      ...(effectiveBranchId ? { branchId: effectiveBranchId } : {}),
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
      ];
    }

    if (statusFilter !== "ALL") {
      where.status = statusFilter;
      where.deletedAt = null;
    }

    if (genderFilter !== "ALL") {
      where.gender = genderFilter;
    }

    const skip = (page - 1) * limit;

    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000);
    const fourteenDaysAhead = new Date(
      today.getTime() + 7 * 24 * 60 * 60 * 1000
    );

    // Fetch members, total count, recently expired, and expiring soon inside a transaction
    const [members, totalCount, recentlyExpired, expiringSoon] =
      await prisma.$transaction([
        prisma.member.findMany({
          where,
          include: {
            package: true,
            branch: { select: { id: true, name: true } },
          },
          orderBy: { createdAt: "desc" },
          skip,
          take: limit,
        }),
        prisma.member.count({ where }),
        prisma.member.findMany({
          where: {
            ...where,
            endDate: {
              gte: thirtyDaysAgo,
              lt: today,
            },
          },
          include: {
            package: true,
            branch: { select: { id: true, name: true } },
          },
          orderBy: { endDate: "desc" },
        }),
        prisma.member.findMany({
          where: {
            ...where,
            status: "ACTIVE",
            endDate: {
              gte: today,
              lte: fourteenDaysAhead,
            },
          },
          include: {
            package: true,
            branch: { select: { id: true, name: true } },
          },
          orderBy: { endDate: "asc" },
        }),
      ]);

    return {
      success: true,
      currentUser: {
        role: admin.role,
        isSuperAdmin: admin.isSuperAdmin,
        branchId: admin.branchId,
        branchName: admin.branchName,
      },
      members: JSON.parse(JSON.stringify(members)),
      totalCount,
      recentlyExpired: JSON.parse(JSON.stringify(recentlyExpired)),
      expiringSoon: JSON.parse(JSON.stringify(expiringSoon)),
    };
  } catch (error) {
    console.error("getMembers error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء جلب المشتركين" };
  }
}

export async function getPackages() {
  try {
    const admin = await verifyAuth();
    const getCachedPackages = unstable_cache(
      async (gymId) => {
        return prisma.package.findMany({
          where: { gymId, deletedAt: null },
        });
      },
      [`packages-${admin.id}`],
      {
        tags: [`packages-${admin.id}`, "packages"],
        revalidate: 3600,
      }
    );
    const packages = await getCachedPackages(admin.id);
    return { success: true, packages: JSON.parse(JSON.stringify(packages)) };
  } catch (error) {
    console.error("getPackages error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء جلب الباقات" };
  }
}

const IRAQI_PHONE_REGEX = /^(07\d{9}|964\d{9})$/;

export async function createMember(data) {
  try {
    const admin = await verifyAuth();

    // Validate phone number
    if (!data.phone || !IRAQI_PHONE_REGEX.test(data.phone.trim())) {
      return {
        success: false,
        error:
          "رقم الهاتف غير صحيح، يجب أن يبدأ بـ 07 ويكون 11 رقماً، أو يبدأ بـ 964 ويكون 12 رقماً",
      };
    }

    const packageId = data.packageId || data.package?.id;

    // Find the package to check duration
    const pkg = await prisma.package.findUnique({
      where: { id: packageId },
    });
    if (!pkg) {
      return { success: false, error: "الباقة المختارة غير موجودة" };
    }

    const startDate = data.startDate ? new Date(data.startDate) : new Date();
    const endDate = data.endDate
      ? new Date(data.endDate)
      : new Date(startDate.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000);
    const pricePaid =
      data.pricePaid !== undefined && data.pricePaid !== null
        ? parseFloat(data.pricePaid)
        : pkg.price;

    const now = new Date();
    const isAlreadyExpired = endDate < now;
    const initialStatus = isAlreadyExpired
      ? "EXPIRED"
      : data.status || "ACTIVE";

    // تحديد فرع اللاعب:
    let assignedBranchId =
      admin.role === "BRANCH_ADMIN"
        ? admin.branchId
        : data.branchId || null;

    if (!assignedBranchId) {
      const gymBranches = await prisma.branch.findMany({
        where: { gymId: admin.id },
        select: { id: true },
      });
      if (gymBranches.length === 1) {
        assignedBranchId = gymBranches[0].id;
      }
    }

    const newMember = await prisma.$transaction(async (tx) => {
      const member = await tx.member.create({
        data: {
          gymId: admin.id,
          name: data.name,
          phone: data.phone,
          packageId: packageId,
          startDate,
          endDate,
          status: initialStatus,
          gender: data.gender || "MALE",
          branchId: assignedBranchId,
        },
        include: {
          package: true,
          branch: { select: { id: true, name: true } },
        },
      });

      await tx.subscription.create({
        data: {
          memberId: member.id,
          packageId: packageId,
          pricePaid,
          startDate,
          endDate,
        },
      });

      return member;
    });

    if (newMember.status === "ACTIVE") {
      const formatArabicDate = (date) => {
        if (!date) return "";
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${year}/${month}/${day}`;
      };

      const formattedStartDate = formatArabicDate(startDate);
      const formattedEndDate = formatArabicDate(endDate);
      const formattedPrice = pricePaid.toLocaleString("en-US");

      const gymName = admin.name || "النادي الرياضي";
      const packageName = newMember.package?.name || "الاشتراك الجديد";

      const messageText = `مرحباً ${newMember.name}! 👋\n\nتم الاشتراك في *${gymName}* 🎯\n\nتفاصيل الاشتراك:\n• فئة الاشتراك: ${packageName}\n• تاريخ البدء: ${formattedStartDate}\n• تاريخ الانتهاء: ${formattedEndDate}\n• المبلغ المدفوع: ${formattedPrice} د.ع\n\nشكراً لثقتك بنا! وبانتظار تمرينك 💪🔥`;

      sendWhatsAppMessage(newMember.phone, messageText).catch((err) => {
        console.error("Async sendWhatsAppMessage error:", err);
      });
    }

    revalidateTag(`members-${admin.id}`);
    revalidateTag("members");

    return { success: true, member: JSON.parse(JSON.stringify(newMember)) };
  } catch (error) {
    console.error("createMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء إضافة المشترك" };
  }
}

export async function updateMember(memberId, data) {
  try {
    const admin = await verifyAuth();

    // Validate phone number if provided
    if (data.phone && !IRAQI_PHONE_REGEX.test(data.phone.trim())) {
      return {
        success: false,
        error:
          "رقم الهاتف غير صحيح، يجب أن يبدأ بـ 07 ويكون 11 رقماً، أو يبدأ بـ 964 ويكون 12 رقماً",
      };
    }

    const currentMember = await prisma.member.findUnique({
      where: { id: memberId },
    });

    if (!currentMember || currentMember.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    // Auto-expire member if they are ACTIVE but past their end date
    const today = new Date();
    if (currentMember.status === "ACTIVE" && currentMember.endDate < today) {
      currentMember.status = "EXPIRED";
      await prisma.member.update({
        where: { id: memberId },
        data: { status: "EXPIRED" },
      });
    }

    const packageId = data.packageId || data.package?.id;
    let startDate = data.startDate ? new Date(data.startDate) : null;
    let endDate = data.endDate ? new Date(data.endDate) : null;

    // Status transition rules:
    // - Cannot change from EXPIRED to ACTIVE or SUSPENDED directly (only via renewal or correcting dates/package to future)
    if (currentMember.status === "EXPIRED") {
      const targetEndDate = endDate || currentMember.endDate;
      const isNewPackage = packageId && packageId !== currentMember.packageId;
      const isFutureDates = (startDate || endDate) && targetEndDate > today;

      if (data.status && data.status !== "EXPIRED") {
        if (!isNewPackage && !isFutureDates) {
          return {
            success: false,
            error:
              "لا يمكن تغيير حالة اللاعب المنتهي اشتراكه إلى نشط أو مجمد إلا عن طريق تجديد الاشتراك أو تحديد تاريخ انتهاء في المستقبل.",
          };
        }
      }
    }

    const updateData = {
      name: data.name,
      phone: data.phone,
      status: data.status,
      gender: data.gender,
    };

    if (admin.role === "BRANCH_ADMIN") {
      updateData.branchId = admin.branchId;
    } else if (data.branchId !== undefined) {
      updateData.branchId = data.branchId || null;
    }

    // If packageId is changing, recalculate dates and log a subscription
    if (packageId && packageId !== currentMember.packageId) {
      const pkg = await prisma.package.findUnique({
        where: { id: packageId },
      });
      if (pkg) {
        updateData.packageId = packageId;

        // Use user-provided dates if present, otherwise calculate them
        const resolvedStart = startDate || new Date();
        const resolvedEnd =
          endDate ||
          new Date(
            resolvedStart.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000
          );

        updateData.startDate = resolvedStart;
        updateData.endDate = resolvedEnd;
        // Since we are changing the package (which is a new subscription period),
        // we can set the status to ACTIVE if the new end date is in the future
        updateData.status = resolvedEnd > today ? "ACTIVE" : "EXPIRED";

        const updated = await prisma.$transaction(async (tx) => {
          const member = await tx.member.update({
            where: { id: memberId },
            data: updateData,
            include: {
              package: true,
              branch: { select: { id: true, name: true } },
            },
          });

          await tx.subscription.create({
            data: {
              memberId,
              packageId,
              pricePaid: pkg.price,
              startDate: resolvedStart,
              endDate: resolvedEnd,
            },
          });

          return member;
        });

        return { success: true, member: JSON.parse(JSON.stringify(updated)) };
      }
    }

    // If only startDate is updated but endDate is not explicitly sent, recalculate endDate based on the current package
    if (startDate && !endDate && currentMember.packageId) {
      const pkg = await prisma.package.findUnique({
        where: { id: currentMember.packageId },
      });
      if (pkg) {
        endDate = new Date(
          startDate.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000
        );
      }
    }

    if (startDate) {
      updateData.startDate = startDate;
    }
    if (endDate) {
      updateData.endDate = endDate;
    }

    // If startDate or endDate changed, update member and latest subscription in a transaction
    const datesChanged =
      (startDate &&
        startDate.getTime() !== new Date(currentMember.startDate).getTime()) ||
      (endDate &&
        endDate.getTime() !== new Date(currentMember.endDate).getTime());

    if (datesChanged) {
      const updated = await prisma.$transaction(async (tx) => {
        const member = await tx.member.update({
          where: { id: memberId },
          data: updateData,
          include: {
            package: true,
            branch: { select: { id: true, name: true } },
          },
        });

        const latestSub = await tx.subscription.findFirst({
          where: { memberId },
          orderBy: { createdAt: "desc" },
        });

        if (latestSub) {
          await tx.subscription.update({
            where: { id: latestSub.id },
            data: {
              startDate: updateData.startDate || undefined,
              endDate: updateData.endDate || undefined,
            },
          });
        }

        return member;
      });

      return { success: true, member: JSON.parse(JSON.stringify(updated)) };
    }

    const updated = await prisma.member.update({
      where: { id: memberId },
      data: updateData,
      include: {
        package: true,
        branch: { select: { id: true, name: true } },
      },
    });

    revalidateTag(`members-${admin.id}`);
    revalidateTag("members");

    return { success: true, member: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("updateMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تعديل بيانات المشترك" };
  }
}

export async function deleteMember(memberId) {
  try {
    const admin = await verifyAuth();

    const member = await prisma.member.findUnique({
      where: { id: memberId, deletedAt: null },
    });

    if (!member || member.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    await prisma.member.update({
      where: { id: memberId },
      data: {
        deletedAt: new Date(),
      },
    });

    revalidateTag(`members-${admin.id}`);
    revalidateTag("members");

    return { success: true };
  } catch (error) {
    console.error("deleteMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء حذف المشترك" };
  }
}

export async function renewMember(memberId, packageId, pricePaid, renewMode) {
  try {
    const admin = await verifyAuth();

    const member = await prisma.member.findUnique({
      where: { id: memberId },
    });

    if (!member || member.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    const pkg = await prisma.package.findUnique({
      where: { id: packageId },
    });
    if (!pkg) {
      return { success: false, error: "الباقة غير موجودة" };
    }

    const today = new Date();
    const previousEndDate = new Date(member.endDate);

    // Calculate normalized days difference
    const getDaysDifference = (d1, d2) => {
      const date1 = new Date(d1.getFullYear(), d1.getMonth(), d1.getDate());
      const date2 = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate());
      const diffTime = date2.getTime() - date1.getTime();
      return Math.floor(diffTime / (1000 * 60 * 60 * 24));
    };

    const diffDays = getDaysDifference(previousEndDate, today);

    let newStartDate;
    let newEndDate;

    if (diffDays <= 7) {
      // Range 1: <= 10 days, continuous renewal (starts from previous end date)
      newStartDate = previousEndDate;
      newEndDate = new Date(
        previousEndDate.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000
      );
    } else if (diffDays > 7 && diffDays <= 25) {
      // Range 2: 10-25 days, admin decides (renewMode is either 'new' or 'continuous')
      if (renewMode === "continuous") {
        newStartDate = previousEndDate;
        newEndDate = new Date(
          previousEndDate.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000
        );
      } else {
        // Defaults to 'new'
        newStartDate = today;
        newEndDate = new Date(
          today.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000
        );
      }
    } else {
      // Range 3: > 25 days, automatic new subscription starting from today
      newStartDate = today;
      newEndDate = new Date(
        today.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000
      );
    }

    const resolvedPricePaid =
      pricePaid !== undefined && pricePaid !== null
        ? parseFloat(pricePaid)
        : pkg.price;

    const updated = await prisma.$transaction(async (tx) => {
      const memberUpdated = await tx.member.update({
        where: { id: memberId },
        data: {
          packageId: packageId,
          startDate: newStartDate,
          endDate: newEndDate,
          status: "ACTIVE",
          lastSuspendedAt: null, // Reset suspend date upon renewal
          lastWarningSentAt: null,
          lastExpiredAlertSentAt: null,
        },
        include: { package: true },
      });

      await tx.subscription.create({
        data: {
          memberId: memberId,
          packageId: packageId,
          pricePaid: resolvedPricePaid,
          startDate: newStartDate,
          endDate: newEndDate,
        },
      });

      return memberUpdated;
    });

    if (updated && updated.phone) {
      try {
        const formatArabicDate = (date) => {
          if (!date) return "";
          const d = new Date(date);
          const year = d.getFullYear();
          const month = String(d.getMonth() + 1).padStart(2, "0");
          const day = String(d.getDate()).padStart(2, "0");
          return `${year}/${month}/${day}`;
        };

        const formattedStartDate = formatArabicDate(newStartDate);
        const formattedEndDate = formatArabicDate(newEndDate);
        const formattedPrice = resolvedPricePaid.toLocaleString("en-US");

        const gymName = admin.name || "النادي الرياضي";
        const packageName = updated.package?.name || "الاشتراك الجديد";

        const messageText = `مرحباً ${updated.name}! 👋\n\nتم تجديد اشتراكك بنجاح في *${gymName}* 🎯\n\nتفاصيل الاشتراك:\n• فئة الاشتراك: ${packageName}\n• تاريخ البدء: ${formattedStartDate}\n• تاريخ الانتهاء: ${formattedEndDate}\n• المبلغ المدفوع: ${formattedPrice} د.ع\n\nشكراً لثقتك بنا! وبانتظار تمرينك 💪🔥`;

        // Trigger message sending asynchronously
        sendWhatsAppMessage(updated.phone, messageText).catch((err) => {
          console.error("Async sendWhatsAppMessage error:", err);
        });
      } catch (waError) {
        console.error("WhatsApp notification prepare error:", waError);
      }
    }

    revalidateTag(`members-${admin.id}`);
    revalidateTag("members");

    return { success: true, member: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("renewMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تجديد الاشتراك" };
  }
}

export async function getMemberSubscriptions(memberId) {
  try {
    const admin = await verifyAuth();

    const member = await prisma.member.findUnique({
      where: { id: memberId },
    });

    if (!member || member.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    const subscriptions = await prisma.subscription.findMany({
      where: { memberId },
      include: { package: true },
      orderBy: { createdAt: "desc" },
    });

    const totalPaid = subscriptions.reduce(
      (sum, sub) => sum + sub.pricePaid,
      0
    );

    return {
      success: true,
      subscriptions: JSON.parse(JSON.stringify(subscriptions)),
      totalPaid,
    };
  } catch (error) {
    console.error("getMemberSubscriptions error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء جلب سجل الاشتراكات" };
  }
}

export async function freezeMember(memberId) {
  try {
    const admin = await verifyAuth();

    const member = await prisma.member.findUnique({
      where: { id: memberId },
    });

    if (!member || member.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    if (member.status === "SUSPENDED") {
      return { success: false, error: "اللاعب مجمد بالفعل" };
    }

    const now = new Date();

    const updated = await prisma.$transaction(async (tx) => {
      const memberUpdated = await tx.member.update({
        where: { id: memberId },
        data: {
          status: "SUSPENDED",
          lastSuspendedAt: now,
        },
        include: { package: true },
      });

      await tx.freezeLog.create({
        data: {
          memberId,
          freezeStart: now,
        },
      });

      return memberUpdated;
    });

    revalidateTag(`members-${admin.id}`);
    revalidateTag("members");

    return { success: true, member: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("freezeMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تجميد المشترك" };
  }
}

export async function unfreezeMember(memberId) {
  try {
    const admin = await verifyAuth();

    const member = await prisma.member.findUnique({
      where: { id: memberId },
    });

    if (!member || member.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    if (member.status !== "SUSPENDED") {
      return { success: false, error: "اللاعب ليس مجمداً" };
    }

    const now = new Date();
    const freezeStart = member.lastSuspendedAt
      ? new Date(member.lastSuspendedAt)
      : new Date();

    // Calculate duration in days
    const diffTime = Math.abs(now - freezeStart);
    const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24))); // Minimum 1 day

    // Extend endDate by diffDays
    const currentEndDate = new Date(member.endDate);
    const newEndDate = new Date(
      currentEndDate.getTime() + diffDays * 24 * 60 * 60 * 1000
    );

    const updated = await prisma.$transaction(async (tx) => {
      const memberUpdated = await tx.member.update({
        where: { id: memberId },
        data: {
          status: "ACTIVE",
          lastSuspendedAt: null,
          endDate: newEndDate,
        },
        include: { package: true },
      });

      // Find the latest active freeze log for this member
      const activeLog = await tx.freezeLog.findFirst({
        where: { memberId, freezeEnd: null },
        orderBy: { freezeStart: "desc" },
      });

      if (activeLog) {
        await tx.freezeLog.update({
          where: { id: activeLog.id },
          data: {
            freezeEnd: now,
            durationDays: diffDays,
          },
        });
      }

      return memberUpdated;
    });

    revalidateTag(`members-${admin.id}`);
    revalidateTag("members");

    return { success: true, member: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("unfreezeMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء إلغاء تجميد المشترك" };
  }
}

export async function sendExpiryAlert(memberId, alertType) {
  try {
    const admin = await verifyAuth();

    const member = await prisma.member.findUnique({
      where: { id: memberId },
      include: { package: true },
    });

    if (!member || member.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    if (!member.phone) {
      return { success: false, error: "اللاعب ليس لديه رقم هاتف مسجل" };
    }

    const formatArabicDate = (date) => {
      if (!date) return "";
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}/${month}/${day}`;
    };

    const formattedEndDate = formatArabicDate(member.endDate);
    const gymName = admin.name || "النادي الرياضي";
    const packageName = member.package?.name || "الاشتراك الحالي";

    let messageText = "";
    if (alertType === "EXPIRING_SOON") {
      messageText = `مرحباً ${member.name}! 👋\n\nنود تذكيرك بأن اشتراكك الحالي في *${gymName}* (فئة: ${packageName}) ينتهي قريباً بتاريخ ${formattedEndDate}.\n\nنتمنى لك استمرار التوفيق في تمارينك! 💪🔥`;
    } else if (alertType === "EXPIRED") {
      messageText = `مرحباً ${member.name}! 👋\n\nنود إعلامك بأن اشتراكك في *${gymName}* قد انتهى بتاريخ ${formattedEndDate}.\n\nبانتظار عودتك وتجديد اشتراكك لمواصلة التمارين! 💪🔥`;
    } else {
      return { success: false, error: "نوع التنبيه غير صالح" };
    }

    const result = await sendWhatsAppMessage(member.phone, messageText);

    if (result.success) {
      const updateData = {};
      if (alertType === "EXPIRING_SOON") {
        updateData.lastWarningSentAt = new Date();
      } else if (alertType === "EXPIRED") {
        updateData.lastExpiredAlertSentAt = new Date();
      }

      await prisma.member.update({
        where: { id: memberId },
        data: updateData,
      });

      return { success: true };
    } else {
      return {
        success: false,
        error: result.error || "فشل إرسال الرسالة عبر الواتساب",
      };
    }
  } catch (error) {
    console.error("sendExpiryAlert error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء إرسال التنبيه" };
  }
}
