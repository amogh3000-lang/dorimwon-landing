import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { media } from "@/data/media";
import { Gallery } from "./Gallery";

describe("Gallery", () => {
  it("renders the section title", () => {
    render(<Gallery />);
    expect(screen.getByRole("heading", { name: "도림원의 공간과 차" })).toBeInTheDocument();
  });

  it("renders every gallery photo with its own alt text", () => {
    render(<Gallery />);
    for (const photo of media.gallery) {
      expect(screen.getByAltText(photo.alt)).toBeInTheDocument();
    }
  });
});
