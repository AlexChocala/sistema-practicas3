import { NextResponse } from "next/server";
import { resetPasswordAction } from "@/features/auth/actions";

export async function POST(req: Request) {
  const body = await req.json();
  const result = await resetPasswordAction(body);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
