import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Home from "./page";

type ObserverCallback = (entries: Array<{ isIntersecting: boolean }>) => void;
let observedCallback: ObserverCallback | null = null;

class FakeIntersectionObserver {
  constructor(callback: ObserverCallback) {
    observedCallback = callback;
  }
  observe = vi.fn();
  disconnect = vi.fn();
}

describe("Home page", () => {
  beforeEach(() => {
    observedCallback = null;
    // @ts-expect-error - test double for a browser API jsdom does not implement
    global.IntersectionObserver = FakeIntersectionObserver;
  });

  afterEach(() => {
    // @ts-expect-error - remove the test double
    delete global.IntersectionObserver;
  });
  it("renders every section heading in spec order, including the new Gallery section", () => {
    render(<Home />);
    const headingTexts = screen
      .getAllByRole("heading", { level: 1 })
      .concat(screen.getAllByRole("heading", { level: 2 }))
      .map((heading) => heading.textContent);

    expect(headingTexts).toEqual([
      "부산 대연동 고수차·보이차 전문 공간, 도림원",
      "차를 마시는 공간을 넘어, 차문화를 연구하고 전하는 곳",
      "도림원 원장 이근주",
      "도림원이 지키는 세 가지 기준",
      "고수차와 보이차, 오래된 나무가 전하는 깊이",
      "도림원의 공간과 차",
      "차를 제대로 배우는 도림원 수업",
      "황궁다법과 한중차문화 연구",
      "도림원 방문 및 상담 안내",
    ]);
  });

  it("renders the mobile sticky CTA bar", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "전화 문의" })).toBeInTheDocument();
  });
});
