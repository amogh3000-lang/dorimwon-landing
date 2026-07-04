import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CoreValues } from "./CoreValues";

describe("CoreValues", () => {
  it("renders the section title", () => {
    render(<CoreValues />);
    expect(screen.getByRole("heading", { level: 2, name: "도림원이 지키는 세 가지 기준" })).toBeInTheDocument();
  });

  it("renders all three value cards with their titles", () => {
    render(<CoreValues />);
    expect(screen.getByRole("heading", { name: "산지를 아는 차" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "마시는 법을 아는 차" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "생활 속에 머무는 차" })).toBeInTheDocument();
  });
});
