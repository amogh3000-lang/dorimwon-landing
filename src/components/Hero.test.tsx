import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { media } from "@/data/media";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders the main headline", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", { level: 1, name: "부산 대연동 고수차·보이차 전문 공간, 도림원" })
    ).toBeInTheDocument();
  });

  it("renders both CTA links pointing to the contact section", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "수업 문의하기" })).toHaveAttribute("href", "#contact");
    expect(screen.getByRole("link", { name: "고수차 상담하기" })).toHaveAttribute("href", "#contact");
  });

  it("renders the real director photo, not a placeholder", () => {
    render(<Hero />);
    expect(screen.getByAltText(media.heroDirector.alt)).toBeInTheDocument();
  });
});
