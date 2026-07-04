import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { buildMetadata, getLocalBusinessJsonLd } from "./seo";

describe("buildMetadata", () => {
  it("includes the required SEO keywords", () => {
    const metadata = buildMetadata();
    expect(metadata.keywords).toContain("부산 보이차");
    expect(metadata.keywords).toContain("도림원");
    expect(metadata.keywords).toContain("황궁다법");
  });

  it("sets the Open Graph locale to Korean", () => {
    const metadata = buildMetadata();
    expect(metadata.openGraph?.locale).toBe("ko_KR");
  });
});

describe("getLocalBusinessJsonLd", () => {
  it("reflects the site phone number and address", () => {
    const jsonLd = getLocalBusinessJsonLd();
    expect(jsonLd.telephone).toBe(siteInfo.phone);
    expect(jsonLd.address.streetAddress).toBe(siteInfo.address);
  });
});
