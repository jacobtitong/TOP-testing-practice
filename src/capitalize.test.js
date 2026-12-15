import { capitalize } from "./capitalize.js";

test("capitalize 'world'", () => {
  expect(capitalize("world")).toBe("World");
});

test("capitalize untrimmed 'hello world'", () => {
  expect(capitalize("  hello     world ")).toBe("Hello world");
});
