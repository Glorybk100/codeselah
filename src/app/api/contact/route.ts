import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  let body: { name?: string; email?: string; need?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name, email, need, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in name, email and message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Lets the UI work in dev before the key is set.
    return NextResponse.json({ error: "Email isn't configured yet." }, { status: 503 });
  }

  const resend = new Resend(apiKey);
  const from = process.env.CONTACT_FROM ?? "codeselah <onboarding@resend.dev>";
  const to = process.env.CONTACT_TO ?? "hello@codeselah.com";

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New project enquiry — ${name}${need ? ` (${need})` : ""}`,
      text: `Name: ${name}\nEmail: ${email}\nNeeds: ${need ?? "—"}\n\n${message}`,
    });
    if (error) return NextResponse.json({ error: "Could not send. Try again?" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not send. Try again?" }, { status: 502 });
  }
}
