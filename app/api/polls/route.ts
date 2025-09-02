import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { cookies } from "next/headers";

export async function GET() {
  return NextResponse.json({ polls: store.list() });
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || !body.title || !Array.isArray(body.options) || body.options.length < 2) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  const created = store.create({ title: body.title, description: body.description, options: body.options });
  return NextResponse.json(created, { status: 201 });
}

 
