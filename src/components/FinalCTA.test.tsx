import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { FinalCTA } from "./FinalCTA";

describe("FinalCTA", () => {
  it("renders the CTA copy", () => {
    render(<FinalCTA />);
    expect(screen.getByText("깊이 있는 차 한 잔을 찾고 계신가요?")).toBeInTheDocument();
  });

  it("links the phone CTA buttons to the tel: href", () => {
    render(<FinalCTA />);
    expect(screen.getByRole("link", { name: "전화 문의하기" })).toHaveAttribute("href", siteInfo.phoneHref);
    expect(screen.getByRole("link", { name: "수업 상담하기" })).toHaveAttribute("href", siteInfo.phoneHref);
  });

  it("links the kakao button to the configured kakao URL", () => {
    render(<FinalCTA />);
    expect(screen.getByRole("link", { name: "카카오톡 문의하기" })).toHaveAttribute("href", siteInfo.kakaoUrl);
  });
});
