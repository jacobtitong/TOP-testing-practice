import { calculator } from "./calculator.js";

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
