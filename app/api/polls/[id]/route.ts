import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { cookies } from "next/headers";

type Params = { params: { id: string } };

export async function GET(_req: Request, { params }: Params) {
  const poll = store.get(params.id);
  if (!poll) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(poll);
}

export async function PATCH(request: Request, { params }: Params) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const updated = store.update(params.id, body ?? {});
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: Params) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const ok = store.delete(params.id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}

 
