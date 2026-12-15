import { calculator } from "./calculator.js";

// Addition
test("add positive integers", () => {
  expect(calculator.sum(3, 5)).toBe(8);
});

test("add negative integers", () => {
  expect(calculator.sum(-2, -1)).toBe(-3);
});

test("add negative and positive integers", () => {
  expect(calculator.sum(-1, 5)).toBe(4);
});

test("add zeroes", () => {
  expect(calculator.sum(0, 0)).toBe(0);
});

test("add strings (throw an error)", () => {
  expect(() => calculator.sum("3", 5)).toThrow(
    "Use integers instead of strings!",
  );
});

// Subtraction
test("subtract positive integers", () => {
  expect(calculator.subtract(3, 5)).toBe(-2);
});

test("subtract negative integers", () => {
  expect(calculator.subtract(-2, -1)).toBe(-1);
});

test("subtract negative and positive integers", () => {
  expect(calculator.subtract(-1, 5)).toBe(-6);
});

test("subtract zeroes", () => {
  expect(calculator.subtract(0, 0)).toBe(0);
});

test("subtract strings (throw an error)", () => {
  expect(() => calculator.subtract("3", 5)).toThrow(
    "Use integers instead of strings!",
  );
});
