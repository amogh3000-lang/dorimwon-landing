import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutDorimwon } from "./AboutDorimwon";

describe("AboutDorimwon", () => {
  it("renders the section title", () => {
    render(<AboutDorimwon />);
    expect(
      screen.getByRole("heading", { name: "차를 마시는 공간을 넘어, 차문화를 연구하고 전하는 곳" })
    ).toBeInTheDocument();
  });

  it("renders all three body paragraphs", () => {
    render(<AboutDorimwon />);
    expect(screen.getByText(/2003년 부산에서 시작되어/)).toBeInTheDocument();
    expect(screen.getByText(/중국 6대 차의 제다와 품평/)).toBeInTheDocument();
    expect(screen.getByText(/차를 단순한 음료로 보지 않습니다/)).toBeInTheDocument();
  });
});
