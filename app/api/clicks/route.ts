import { NextResponse } from "next/server";
import { addClick, readClicks } from "@/lib/clicks";
import { links } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await readClicks());
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const link = links.find((item) => item.id === body?.id);
  if (!link) {
    return NextResponse.json({ error: "unknown link" }, { status: 400 });
  }
  return NextResponse.json({ id: link.id, count: await addClick(link.id) });
}
