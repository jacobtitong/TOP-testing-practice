import { reverseString } from "./reverse-string.js";

test("reverse 'world'", () => {
  expect(reverseString("world")).toBe("dlrow");
});

test("reverse untrimmed 'hello world'", () => {
  expect(reverseString("  hello     world ")).toBe(" dlrow     olleh  ");
});
