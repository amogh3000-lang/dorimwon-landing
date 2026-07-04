import { describe, expect, it } from "vitest";
import { alt, contentType, size } from "./opengraph-image";

describe("opengraph-image metadata", () => {
  it("exposes the expected OG image dimensions and type", () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe("image/png");
    expect(alt).toContain("도림원");
  });
});
