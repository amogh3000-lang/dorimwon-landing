import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FadeIn } from "./FadeIn";

type ObserverCallback = (entries: Array<{ isIntersecting: boolean }>) => void;
let observedCallback: ObserverCallback | null = null;

class FakeIntersectionObserver {
  constructor(callback: ObserverCallback) {
    observedCallback = callback;
  }
  observe = vi.fn();
  disconnect = vi.fn();
}

describe("FadeIn", () => {
  beforeEach(() => {
    observedCallback = null;
    // @ts-expect-error - test double for a browser API jsdom does not implement
    global.IntersectionObserver = FakeIntersectionObserver;
  });

  afterEach(() => {
    // @ts-expect-error - remove the test double
    delete global.IntersectionObserver;
  });

  it("starts translated/transparent, then becomes visible on intersection", () => {
    render(
      <FadeIn>
        <p>내용</p>
      </FadeIn>
    );
    const wrapper = screen.getByText("내용").parentElement as HTMLElement;
    expect(wrapper).toHaveClass("opacity-0");
    act(() => {
      observedCallback?.([{ isIntersecting: true }]);
    });
    expect(wrapper).toHaveClass("opacity-100");
  });
});
