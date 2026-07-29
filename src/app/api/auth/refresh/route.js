import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { tryRefreshToken } from "@/lib/auth";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refresh_token")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { success: false, error: "No refresh token provided" },
        { status: 401 }
      );
    }

    const refreshResult = await tryRefreshToken(refreshToken);

    if (!refreshResult) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired refresh token" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      accessToken: refreshResult.newAccessToken,
    });
  } catch (error) {
    console.error("Refresh route error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
