import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contact";

export const runtime = "nodejs";

const json = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

const MAX_BODY_BYTES = 12_000;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);

  if (origin) {
    try {
      if (new URL(origin).origin !== requestUrl.origin) {
        return json("This request could not be verified.", 403);
      }
    } catch {
      return json("This request could not be verified.", 403);
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json("Please submit a valid message.", 400);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return json("Your message is too large.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json("Please submit a valid message.", 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check the highlighted fields and try again.", errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // Silently accept bot submissions without sending email.
  if (parsed.data.website) return json("Thanks — your message has been received.", 200);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return json("The contact form is not configured yet. Please reach us through LinkedIn.", 503);
  }

  const { name, email, company, topic, message } = parsed.data;
  const subject = `ANITHIUM website enquiry: ${topic}`;
  const text = [
    "A new enquiry was submitted through anithium.com.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Topic: ${topic}`,
    "",
    "Message:",
    message
  ].join("\\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject, text }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000)
    });

    if (!response.ok) {
      console.error("Contact email provider rejected a message:", response.status);
      return json("We couldn't send your message right now. Please try LinkedIn instead.", 502);
    }
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return json("We couldn't send your message right now. Please try LinkedIn instead.", 502);
  }

  return json("Thanks — your message has been sent. We'll be in touch.", 200);
}
