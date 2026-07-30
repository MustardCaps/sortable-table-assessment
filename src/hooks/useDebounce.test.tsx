import { renderHook, act } from "@testing-library/react";
import useDebounce from "./useDebounce";

describe("useDebounce hook", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });
  test("should not update the value before the delay has elapsed", () => {
    // 1. Verify initial state
    const { result, rerender } = renderHook(
      ({ val }) => useDebounce(val, 500),
      { initialProps: { val: "initial" } },
    );
    expect(result.current).toBe("initial");

    // 2. Verify timed update
    rerender({ val: "updated" });
    act(() => jest.advanceTimersByTime(499)); // just under the delay
    expect(result.current).toBe("initial"); // should NOT have updated yet
    act(() => jest.advanceTimersByTime(1)); // now cross the threshold
    expect(result.current).toBe("updated");
  });
  test("should reset the timer and only apply the final value on rapid changes", () => {
    // 1. Verify initial state
    const { result, rerender } = renderHook(
      ({ val }) => useDebounce(val, 500),
      { initialProps: { val: "initial" } },
    );
    expect(result.current).toBe("initial");

    rerender({ val: "updated" });
    act(() => jest.advanceTimersByTime(100)); // advance by a smaller amount
    expect(result.current).toBe("initial"); // should NOT have updated yet
    rerender({ val: "final" });
    act(() => jest.advanceTimersByTime(100)); // advance by a smaller amount again, not enough for threshold
    expect(result.current).toBe("initial"); // should NOT have updated yet
    act(() => jest.advanceTimersByTime(400)); // exceed the threshold
    expect(result.current).toBe("final");
  });
});
