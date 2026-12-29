import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { contactSchema } from "@/lib/validation/contact";

export const runtime = "nodejs";

const json = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

const MAX_BODY_BYTES = 12_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_SECONDS = 60;

async function readLimitedBody(request: Request): Promise<string | null> {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(body);
  } catch {
    return null;
  }
}

async function checkRateLimit(request: Request): Promise<"allowed" | "limited" | "unavailable"> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!redisUrl || !redisToken) return "unavailable";

  // Vercel supplies x-real-ip at the edge. Never use client-controlled
  // x-forwarded-for as the rate-limit identity.
  const clientIp = request.headers.get("x-real-ip")?.trim();
  if (!clientIp || isIP(clientIp) === 0) return "unavailable";

  const ipHash = createHash("sha256").update(clientIp).digest("hex");
  const key = `anithium:contact:rate:${ipHash}`;
  const script = "local count = redis.call('INCR', KEYS[1]); if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]); end; return count";

  try {
    const response = await fetch(`${redisUrl.replace(/\/$/, "")}/`, {
      method: "POST",
      headers: { Authorization: `Bearer ${redisToken}`, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", script, "1", key, String(RATE_WINDOW_SECONDS)]),
      cache: "no-store",
      signal: AbortSignal.timeout(2_500)
    });
    if (!response.ok) return "unavailable";

    const result = (await response.json()) as { result?: number; error?: string };
    if (result.error || typeof result.result !== "number") return "unavailable";
    return result.result > RATE_LIMIT ? "limited" : "allowed";
  } catch {
    return "unavailable";
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);

  // The browser contact form is same-origin. Reject missing or mismatched
  // Origin headers instead of accepting an ambiguous request.
  if (!origin) return json("This request could not be verified.", 403);
  try {
    if (new URL(origin).origin !== requestUrl.origin) {
      return json("This request could not be verified.", 403);
    }
  } catch {
    return json("This request could not be verified.", 403);
  }

  const contentType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (contentType !== "application/json") {
    return json("Please submit a valid message.", 415);
  }

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return json("This request could not be verified.", 403);
  }

  const rawBody = await readLimitedBody(request);
  if (rawBody === null) return json("Your message is too large or invalid. Please try again.", 413);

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

  if (parsed.data.website) return json("Thanks — your message has been received.", 200);

  const rateLimit = await checkRateLimit(request);
  if (rateLimit === "limited") {
    return NextResponse.json(
      { message: "Too many messages have been sent. Please wait a minute and try again." },
      { status: 429, headers: { "Retry-After": String(RATE_WINDOW_SECONDS) } }
    );
  }
  if (rateLimit === "unavailable") {
    console.error("Contact rate limiting is unavailable; message delivery was blocked.");
    return json("The contact form is temporarily unavailable. Please reach us through LinkedIn.", 503);
  }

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
  ].join("\n");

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
