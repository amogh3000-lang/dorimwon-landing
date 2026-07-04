import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { StickyCTA } from "./StickyCTA";

describe("StickyCTA", () => {
  it("renders a call link and a class-inquiry link", () => {
    render(<StickyCTA />);
    expect(screen.getByRole("link", { name: "전화 문의" })).toHaveAttribute("href", siteInfo.phoneHref);
    expect(screen.getByRole("link", { name: "수업 문의" })).toHaveAttribute("href", "#contact");
  });

  it("is hidden above the mobile breakpoint", () => {
    const { container } = render(<StickyCTA />);
    expect(container.firstChild).toHaveClass("md:hidden");
  });
});
