import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { media } from "@/data/media";
import { RoyalTeaMethod } from "./RoyalTeaMethod";

describe("RoyalTeaMethod", () => {
  it("renders the section title", () => {
    render(<RoyalTeaMethod />);
    expect(screen.getByRole("heading", { name: "황궁다법과 한중차문화 연구" })).toBeInTheDocument();
  });

  it("renders the body paragraphs", () => {
    render(<RoyalTeaMethod />);
    expect(screen.getByText("도림원은 한국과 중국의 차문화를 함께 연구하는 공간입니다.")).toBeInTheDocument();
    expect(screen.getByText(/황궁다법은 중국 황실 문화와/)).toBeInTheDocument();
  });

  it("renders the real royal-tea-method photo", () => {
    render(<RoyalTeaMethod />);
    expect(screen.getByAltText(media.royalTeaMethod.alt)).toBeInTheDocument();
  });
});
