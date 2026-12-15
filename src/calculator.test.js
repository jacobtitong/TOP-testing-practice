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

// Division
test("divide positive integers", () => {
  expect(calculator.divide(3, 5)).toBe(0.6);
});

test("divide negative integers", () => {
  expect(calculator.divide(-2, -1)).toBe(2);
});

test("divide negative and positive integers", () => {
  expect(calculator.divide(-1, 5)).toBe(-0.2);
});

test("divide 0 by a number", () => {
  expect(calculator.divide(0, 5)).toBe(0);
});

test("divide by zero (throw an error)", () => {
  expect(() => calculator.divide(3, 0)).toThrow("Cannot divide by zero!");
});

test("divide strings (throw an error)", () => {
  expect(() => calculator.divide("3", 5)).toThrow(
    "Use integers instead of strings!",
  );
});

// Multiplication
test("multiply positive integers", () => {
  expect(calculator.multiply(3, 5)).toBe(15);
});

test("multiply negative integers", () => {
  expect(calculator.multiply(-2, -1)).toBe(2);
});

test("multiply negative and positive integers", () => {
  expect(calculator.multiply(-1, 5)).toBe(-5);
});

test("multiply 0 by a number", () => {
  expect(calculator.multiply(0, 5)).toBe(0);
});

test("multiply by zero", () => {
  expect(calculator.multiply(3, 0)).toBe(0);
});

test("multiply strings (throw an error)", () => {
  expect(() => calculator.multiply("3", 5)).toThrow(
    "Use integers instead of strings!",
  );
});
