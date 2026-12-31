import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import Toast from "../src/components/Toast/Toast";

function setup() {
  const onClose = vi.fn();
  const { unmount } = render(
    <Toast message="2 x Mens Cotton Jacket" id={7} onClose={onClose} />,
  );
  return { onClose, unmount };
}

describe("Toast", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders", () => {
    vi.useFakeTimers();
    setup();
    expect(screen.getByText("ADDED TO CART")).toBeInTheDocument();
    expect(screen.getByText("2 x Mens Cotton Jacket")).toBeInTheDocument();
  });

  it("closes after the duration", () => {
    vi.useFakeTimers();
    const { onClose } = setup();
    vi.advanceTimersByTime(3999);
    expect(onClose).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onClose).toHaveBeenCalledExactlyOnceWith(7);
  });

  it("does cleanup on unmount", () => {
    vi.useFakeTimers();
    const { onClose, unmount } = setup();
    unmount();
    vi.advanceTimersByTime(5000);
    expect(onClose).not.toHaveBeenCalled();
  });
});
