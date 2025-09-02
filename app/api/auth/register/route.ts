import { NextResponse } from "next/server";
import { registerUser } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as { email?: string; password?: string } | null;
  if (!body?.email || !body?.password) return NextResponse.json({ error: "email and password required" }, { status: 400 });
  try {
    const user = registerUser(body.email, body.password);
    (await cookies()).set("userId", user.id, { httpOnly: true });
    return NextResponse.json({ id: user.id, email: user.email }, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Unable to register" }, { status: 400 });
  }
}


