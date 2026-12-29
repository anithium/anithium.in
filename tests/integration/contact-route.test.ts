import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../../src/app/api/contact/route";

const validContact = {
  name: "Aarav Sharma",
  email: "aarav@example.com",
  company: "Example Labs",
  topic: "software",
  message: "We would like to discuss a new web application."
};

const defaultHeaders = {
  "content-type": "application/json",
  origin: "http://localhost:3000",
  "x-real-ip": "203.0.113.10"
};

function makeRequest(body: string, headers: Record<string, string> = defaultHeaders) {
  return new Request("http://localhost:3000/api/contact", { method: "POST", headers, body });
}

async function readResponse(response: Response) {
  return {
    status: response.status,
    body: (await response.json()) as { message: string; errors?: Record<string, string[]> }
  };
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("CONTACT_TO_EMAIL", "");
    vi.stubEnv("CONTACT_FROM_EMAIL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test_redis_token");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("rejects a request from a different origin", async () => {
    const response = await POST(makeRequest(JSON.stringify(validContact), { ...defaultHeaders, origin: "https://attacker.example" }));
    expect(response.status).toBe(403);
    expect((await response.json()).message).toContain("could not be verified");
  });

  it("rejects requests without an Origin header", async () => {
    const { origin: _origin, ...headers } = defaultHeaders;
    const response = await POST(makeRequest(JSON.stringify(validContact), headers));
    expect(response.status).toBe(403);
  });

  it("rejects non-JSON content types", async () => {
    const response = await POST(makeRequest(JSON.stringify(validContact), { ...defaultHeaders, "content-type": "text/plain" }));
    expect(response.status).toBe(415);
  });

  it("rejects cross-site fetch metadata", async () => {
    const response = await POST(makeRequest(JSON.stringify(validContact), { ...defaultHeaders, "sec-fetch-site": "cross-site" }));
    expect(response.status).toBe(403);
  });

  it("rejects malformed JSON", async () => {
    const response = await POST(makeRequest("{invalid"));
    expect(response.status).toBe(400);
    expect((await response.json()).message).toContain("valid message");
  });

  it("rejects payloads larger than the request limit", async () => {
    const response = await POST(makeRequest(" ".repeat(12_001)));
    expect(response.status).toBe(413);
  });

  it("returns field errors for invalid contact data", async () => {
    const response = await POST(makeRequest(JSON.stringify({ ...validContact, email: "not-an-email" })));
    const result = await readResponse(response);
    expect(result.status).toBe(400);
    expect(result.body.errors?.email).toBeDefined();
  });

  it("silently accepts honeypot submissions without sending email", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = await POST(makeRequest(JSON.stringify({ ...validContact, website: "https://spam.example" })));
    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports missing email configuration without calling the provider", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ result: 1 }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const response = await POST(makeRequest(JSON.stringify(validContact)));
    expect(response.status).toBe(503);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://redis.example/");
  });

  it("sends a validated enquiry through Resend", async () => {
    vi.stubEnv("RESEND_API_KEY", "test_api_key");
    vi.stubEnv("CONTACT_TO_EMAIL", "hello@anithium.com");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Website <website@anithium.com>");
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ result: 1 }), { status: 200 }))
      .mockResolvedValueOnce(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(makeRequest(JSON.stringify(validContact)));
    expect(response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenLastCalledWith("https://api.resend.com/emails", expect.objectContaining({
      method: "POST",
      headers: expect.objectContaining({ Authorization: "Bearer test_api_key" })
    }));

    const requestOptions = fetchMock.mock.calls[1]?.[1] as RequestInit;
    const email = JSON.parse(String(requestOptions.body)) as { to: string[]; reply_to: string; text: string };
    expect(email.to).toEqual(["hello@anithium.com"]);
    expect(email.reply_to).toBe(validContact.email);
    expect(email.text).toContain(validContact.message);
  });

  it("returns a gateway error when the email provider rejects the request", async () => {
    vi.stubEnv("RESEND_API_KEY", "test_api_key");
    vi.stubEnv("CONTACT_TO_EMAIL", "hello@anithium.com");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Website <website@anithium.com>");
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ result: 1 }), { status: 200 }))
      .mockResolvedValueOnce(new Response(null, { status: 429 })));
    const response = await POST(makeRequest(JSON.stringify(validContact)));
    expect(response.status).toBe(502);
  });

  it("returns a gateway error when the email provider request fails", async () => {
    vi.stubEnv("RESEND_API_KEY", "test_api_key");
    vi.stubEnv("CONTACT_TO_EMAIL", "hello@anithium.com");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Website <website@anithium.com>");
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ result: 1 }), { status: 200 }))
      .mockRejectedValueOnce(new Error("network unavailable")));
    const response = await POST(makeRequest(JSON.stringify(validContact)));
    expect(response.status).toBe(502);
  });

  it("returns 429 with Retry-After when the IP exceeds the rate limit", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ result: 6 }), { status: 200 })));
    const response = await POST(makeRequest(JSON.stringify(validContact)));
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("60");
  });

  it("uses the Vercel-provided x-real-ip instead of x-forwarded-for", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ result: 1 }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const response = await POST(makeRequest(JSON.stringify(validContact), { ...defaultHeaders, "x-forwarded-for": "198.51.100.99" }));
    expect(response.status).toBe(503);
    expect(fetchMock).toHaveBeenCalledOnce();
    const redisCommand = JSON.parse(String((fetchMock.mock.calls[0]?.[1] as RequestInit).body)) as string[];
    expect(redisCommand[3]).toBe("anithium:contact:rate:631f08140b24b7274d12df3c37a1a80ce5876dafd7007d772e0114fddf88b682");
  });

  it("fails closed when the trusted client IP is missing or invalid", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = await POST(makeRequest(JSON.stringify(validContact), { ...defaultHeaders, "x-real-ip": "not-an-ip" }));
    expect(response.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fails closed when Redis is unavailable", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Redis unavailable")));
    const response = await POST(makeRequest(JSON.stringify(validContact)));
    expect(response.status).toBe(503);
  });

  it("fails closed when rate-limit configuration is missing", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = await POST(makeRequest(JSON.stringify(validContact)));
    expect(response.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fails closed when Redis returns an invalid response", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ result: "invalid" }), { status: 200 })));
    const response = await POST(makeRequest(JSON.stringify(validContact)));
    expect(response.status).toBe(503);
  });
});
