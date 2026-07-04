import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeading } from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders the title as a level-2 heading", () => {
    render(<SectionHeading title="도림원 소개" />);
    expect(screen.getByRole("heading", { level: 2, name: "도림원 소개" })).toBeInTheDocument();
  });

  it("renders the eyebrow when provided", () => {
    render(<SectionHeading eyebrow="ABOUT" title="도림원 소개" />);
    expect(screen.getByText("ABOUT")).toBeInTheDocument();
  });
});
