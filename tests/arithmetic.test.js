import { describe, expect, it } from "vitest";
import { calculate } from "../src/arithmetic.js";

describe("calculate", () => {
  it.each([
    [2.5, "add", 1.25, 3.75],
    [2, "subtract", 5, -3],
    [-4, "multiply", 3, -12],
    [7, "divide", 2, 3.5],
  ])("calculates %s %s %s", (first, operation, second, expected) => {
    expect(calculate(first, operation, second)).toBe(expected);
  });

  it("allows zero as a dividend", () => {
    expect(calculate(0, "divide", 5)).toBe(0);
  });

  it("rejects division by zero with a helpful message", () => {
    expect(() => calculate(8, "divide", 0)).toThrow(
      "Cannot divide by zero. Enter a non-zero second number.",
    );
  });

  it.each([
    [NaN, 2],
    [2, Infinity],
  ])("rejects non-finite operands (%s, %s)", (first, second) => {
    expect(() => calculate(first, "add", second)).toThrow(
      "Enter valid, finite numbers.",
    );
  });

  it("rejects an overflowing result", () => {
    expect(() => calculate(Number.MAX_VALUE, "multiply", 2)).toThrow(
      "The result is too large. Try smaller numbers.",
    );
  });

  it("rejects an unsupported operation", () => {
    expect(() => calculate(1, "power", 2)).toThrow("Choose a valid operation.");
  });
});
