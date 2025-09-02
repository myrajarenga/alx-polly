import { NextResponse } from "next/server";
import { verifyUser } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as { email?: string; password?: string } | null;
  if (!body?.email || !body?.password) return NextResponse.json({ error: "email and password required" }, { status: 400 });
  const user = verifyUser(body.email, body.password);
  if (!user) return NextResponse.json({ error: "invalid credentials" }, { status: 401 });
  (await cookies()).set("userId", user.id, { httpOnly: true });
  return NextResponse.json({ id: user.id, email: user.email });
}


