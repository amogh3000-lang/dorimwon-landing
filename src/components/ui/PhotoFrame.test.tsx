import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PhotoFrame } from "./PhotoFrame";

describe("PhotoFrame", () => {
  it("renders the image with the given alt text", () => {
    render(<PhotoFrame src="/images/director-hero.jpg" alt="원장 이근주" />);
    expect(screen.getByAltText("원장 이근주")).toBeInTheDocument();
  });

  it("applies the requested aspect-ratio class to the wrapper", () => {
    const { container } = render(<PhotoFrame src="/images/x.jpg" alt="찻잔" aspect="1:1" />);
    expect(container.firstChild).toHaveClass("aspect-square");
  });

  it("defaults to the 4:3 aspect class", () => {
    const { container } = render(<PhotoFrame src="/images/x.jpg" alt="차실" />);
    expect(container.firstChild).toHaveClass("aspect-[4/3]");
  });
});
