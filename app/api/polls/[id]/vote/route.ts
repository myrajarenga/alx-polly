import { NextResponse } from "next/server";
import { store } from "@/lib/store";

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  const body = await request.json().catch(() => null) as { optionId?: string } | null;
  if (!body?.optionId) return NextResponse.json({ error: "optionId required" }, { status: 400 });
  const { id } = await params;
  const updated = store.vote(id, body.optionId);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}


