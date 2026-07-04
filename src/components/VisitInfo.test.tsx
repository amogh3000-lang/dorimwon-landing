import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { VisitInfo } from "./VisitInfo";

describe("VisitInfo", () => {
  it("renders the section title", () => {
    render(<VisitInfo />);
    expect(screen.getByRole("heading", { name: "도림원 방문 및 상담 안내" })).toBeInTheDocument();
  });

  it("renders the address and phone number", () => {
    render(<VisitInfo />);
    expect(screen.getByText(siteInfo.address)).toBeInTheDocument();
    expect(screen.getByText(siteInfo.phone)).toBeInTheDocument();
  });

  it("links the map button to the configured map URL", () => {
    render(<VisitInfo />);
    expect(screen.getByRole("link", { name: "오시는 길 보기" })).toHaveAttribute("href", siteInfo.mapUrl);
  });
});
