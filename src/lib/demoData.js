export const demoGym = {
  id: "gym-1",
  name: "الخشن",
  uniqueName: "alkhashen-gym",
  address: "بغداد، الكرادة، قرب ساحة التحريات",
  phone: "07701234567",
  imageUrl: "/images/logo.png",
};

export const demoPackages = [
  {
    id: "pkg-1",
    name: "الاشتراك الشهري العادي",
    price: 35000,
    durationDays: 30,
  },
  { id: "pkg-2", name: "اشتراك 3 أشهر (عروض)", price: 90000, durationDays: 90 },
  {
    id: "pkg-3",
    name: "الاشتراك الذهبي VIP (6 أشهر)",
    price: 180000,
    durationDays: 180,
  },
];

export const demoMembers = [
  {
    id: "mem-1",
    name: "علي أحمد السعدي",
    phone: "07801112223",
    status: "ACTIVE",
    package: demoPackages[2], // VIP
    startDate: new Date("2026-06-15T00:00:00Z"),
    endDate: new Date("2026-12-15T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-2",
    name: "محمد جاسم الدفاعي",
    phone: "07705556667",
    status: "ACTIVE",
    package: demoPackages[1], // 3 Months
    startDate: new Date("2026-05-20T00:00:00Z"),
    endDate: new Date("2026-06-20T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-3",
    name: "سجاد كريم العبيدي",
    phone: "07504443332",
    status: "EXPIRED",
    package: demoPackages[0], // 1 Month
    startDate: new Date("2026-05-10T00:00:00Z"),
    endDate: new Date("2026-06-10T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-4",
    name: "حسين علي البهادلي",
    phone: "07809998887",
    status: "SUSPENDED",
    package: demoPackages[1], // 3 Months
    startDate: new Date("2026-06-05T00:00:00Z"),
    endDate: new Date("2026-09-05T00:00:00Z"),
    lastSuspendedAt: new Date("2026-06-15T00:00:00Z"),
  },
  {
    id: "mem-5",
    name: "حسن مهدي الجبوري",
    phone: "07712223334",
    status: "ACTIVE",
    package: demoPackages[0], // 1 Month
    startDate: new Date("2026-06-18T00:00:00Z"),
    endDate: new Date("2026-07-18T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-6",
    name: "مصطفى كامل الخفاجي",
    phone: "07813334445",
    status: "ACTIVE",
    package: demoPackages[2], // VIP
    startDate: new Date("2026-05-30T00:00:00Z"),
    endDate: new Date("2026-06-30T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-7",
    name: "عمر فاروق الراوي",
    phone: "07709990001",
    status: "EXPIRED",
    package: demoPackages[0], // 1 Month
    startDate: new Date("2026-04-25T00:00:00Z"),
    endDate: new Date("2026-05-25T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-8",
    name: "عباس فاضل الربيعي",
    phone: "07507778889",
    status: "ACTIVE",
    package: demoPackages[1], // 3 Months
    startDate: new Date("2026-05-05T00:00:00Z"),
    endDate: new Date("2026-08-05T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-9",
    name: "عبد الله حميد الدليمي",
    phone: "07802228881",
    status: "SUSPENDED",
    package: demoPackages[0], // 1 Month
    startDate: new Date("2026-06-10T00:00:00Z"),
    endDate: new Date("2026-07-10T00:00:00Z"),
    lastSuspendedAt: new Date("2026-06-18T00:00:00Z"),
  },
  {
    id: "mem-10",
    name: "يوسف رائد العزاوي",
    phone: "07703337772",
    status: "ACTIVE",
    package: demoPackages[0], // 1 Month
    startDate: new Date("2026-06-22T00:00:00Z"),
    endDate: new Date("2026-07-22T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-11",
    name: "منتظر عمار التميمي",
    phone: "07814445556",
    status: "ACTIVE",
    package: demoPackages[1], // 3 Months
    startDate: new Date("2026-06-12T00:00:00Z"),
    endDate: new Date("2026-06-20T00:00:00Z"),
    lastSuspendedAt: null,
  },
  {
    id: "mem-12",
    name: "كرار حيدر الشمري",
    phone: "07502224448",
    status: "EXPIRED",
    package: demoPackages[2], // VIP
    startDate: new Date("2025-10-10T00:00:00Z"),
    endDate: new Date("2026-04-10T00:00:00Z"),
    lastSuspendedAt: null,
  },
];

export const demoStats = {
  total: demoMembers.length,
  active: demoMembers.filter((m) => m.status === "ACTIVE").length,
  suspended: demoMembers.filter((m) => m.status === "SUSPENDED").length,
  expired: demoMembers.filter((m) => m.status === "EXPIRED").length,
};

export const demoWorkoutPlans = [
  {
    id: "plan-1",
    title: "منهاج التضخيم وزيادة الكتلة العضلية",
    notes:
      "شرب 3 لتر ماء يومياً، النوم 8 ساعات، الالتزام بالوجبات قبل التمرين بـ ساعتين",
    member: demoMembers[0],
  },
  {
    id: "plan-2",
    title: "منهاج التنشيف وحرق الدهون (كارديو مكثف)",
    notes:
      "تجنب الكربوهيدرات البسيطة بعد الساعة 6 مساءً، كارديو 30 دقيقة بعد التمرين",
    member: demoMembers[1],
  },
];
