import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders the site name, address, and phone number", () => {
    render(<Footer />);
    expect(screen.getByText(siteInfo.name)).toBeInTheDocument();
    expect(screen.getByText(siteInfo.address)).toBeInTheDocument();
    expect(screen.getByText(siteInfo.phone)).toBeInTheDocument();
  });

  it("reserves bottom padding on mobile for the sticky CTA bar", () => {
    const { container } = render(<Footer />);
    expect(container.firstChild).toHaveClass("pb-20");
  });
});
