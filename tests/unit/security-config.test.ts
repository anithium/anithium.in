import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("security configuration", () => {
  it("defines a restrictive Content Security Policy and baseline security headers", () => {
    const config = readFileSync("next.config.ts", "utf8");
    for (const directive of [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "script-src 'self' 'unsafe-inline'",
      "upgrade-insecure-requests"
    ]) expect(config).toContain(directive);
    expect(config).toContain("X-Content-Type-Options");
    expect(config).toContain("X-Frame-Options");
    expect(config).toContain("Strict-Transport-Security");
    expect(config).toContain("Referrer-Policy");
  });
});
