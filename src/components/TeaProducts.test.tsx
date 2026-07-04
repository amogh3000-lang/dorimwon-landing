import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { teaProductCategories } from "@/data/products";
import { media } from "@/data/media";
import { TeaProducts } from "./TeaProducts";

describe("TeaProducts", () => {
  it("renders the section title", () => {
    render(<TeaProducts />);
    expect(
      screen.getByRole("heading", { name: "고수차와 보이차, 오래된 나무가 전하는 깊이" })
    ).toBeInTheDocument();
  });

  it("renders every product category", () => {
    render(<TeaProducts />);
    for (const category of teaProductCategories) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }
  });

  it("renders the real tea-shelf photo", () => {
    render(<TeaProducts />);
    expect(screen.getByAltText(media.teaProductsShelf.alt)).toBeInTheDocument();
  });
});
