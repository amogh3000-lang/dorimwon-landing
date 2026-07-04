import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { directorProfile } from "@/data/profile";
import { media } from "@/data/media";
import { DirectorProfile } from "./DirectorProfile";

describe("DirectorProfile", () => {
  it("renders the director name in the heading", () => {
    render(<DirectorProfile />);
    expect(screen.getByRole("heading", { name: "도림원 원장 이근주" })).toBeInTheDocument();
  });

  it("renders the real director portrait photo", () => {
    render(<DirectorProfile />);
    expect(screen.getByAltText(media.directorPortrait.alt)).toBeInTheDocument();
  });

  it("renders all 8 career highlight cards in a single mobile column", () => {
    render(<DirectorProfile />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(directorProfile.careerHighlights.length);
    expect(items[0].parentElement).toHaveClass("grid-cols-1");
    expect(screen.getByText("황궁다법 전승자")).toBeInTheDocument();
  });
});
