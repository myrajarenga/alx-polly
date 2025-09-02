import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value ?? null;
  return NextResponse.json({ userId });
}

export async function DELETE() {
  (await cookies()).delete("userId");
  return NextResponse.json({ success: true });
}


