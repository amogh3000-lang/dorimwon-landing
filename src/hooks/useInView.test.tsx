import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useInView } from "./useInView";

type ObserverCallback = (entries: Array<{ isIntersecting: boolean }>) => void;
let observedCallback: ObserverCallback | null = null;
const disconnect = vi.fn();

class FakeIntersectionObserver {
  constructor(callback: ObserverCallback) {
    observedCallback = callback;
  }
  observe = vi.fn();
  disconnect = disconnect;
}

function TestComponent() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-testid="target">
      {isInView ? "visible" : "hidden"}
    </div>
  );
}

describe("useInView", () => {
  beforeEach(() => {
    observedCallback = null;
    disconnect.mockClear();
    // @ts-expect-error - test double for a browser API jsdom does not implement
    global.IntersectionObserver = FakeIntersectionObserver;
  });

  afterEach(() => {
    // @ts-expect-error - remove the test double
    delete global.IntersectionObserver;
  });

  it("flips isInView to true once the element intersects", () => {
    const { getByTestId } = render(<TestComponent />);
    expect(getByTestId("target")).toHaveTextContent("hidden");
    act(() => {
      observedCallback?.([{ isIntersecting: true }]);
    });
    expect(getByTestId("target")).toHaveTextContent("visible");
  });

  it("disconnects the observer after becoming visible", () => {
    render(<TestComponent />);
    act(() => {
      observedCallback?.([{ isIntersecting: true }]);
    });
    expect(disconnect).toHaveBeenCalledTimes(1);
  });
});
