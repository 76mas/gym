import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

export async function verifyAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    console.error("JWT_SECRET is not defined in environment variables");
    throw new Error("Internal Server Error: Missing Auth Configuration");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, jwtSecret);
  } catch (jwtError) {
    console.warn("JWT validation failed:", jwtError.message);
    try {
      const cookieStore = await cookies();
      cookieStore.delete("token");
    } catch {}
    redirect("/login?expired=1");
  }

  try {
    const gym = await prisma.gym.findUnique({
      where: { id: decoded.id },
    });

    if (!gym) {
      console.warn(`Gym not found (id: ${decoded.id})`);
      try {
        const cookieStore = await cookies();
        cookieStore.delete("token");
      } catch {}
      redirect("/login?expired=1");
    }

    return gym;
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("Database query failed during auth verification:", error);
    throw new Error("حدث خطأ في الاتصال بقاعدة البيانات. يرجى المحاولة لاحقاً.");
  }
}
