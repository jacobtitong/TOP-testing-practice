import { caesarCipher } from "./caesar-cipher.js";

test("encrypt plaintext (default)", () => {
  expect(caesarCipher("Beware the Ides of March", 7)).toBe(
    "Ildhyl aol Pklz vm Thyjo",
  );
});

test("encrypt plaintext (punctuation preservation)", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("encrypt plaintext (case preservation)", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("encrypt plaintext (high number of key)", () => {
  expect(caesarCipher("this is high", 33)).toBe("aopz pz opno");
});

test("encrypt plaintext (low number of key)", () => {
  expect(caesarCipher("this is low", 4)).toBe("xlmw mw psa");
});

test("encrypt plaintext (positive key)", () => {
  expect(caesarCipher("state", 4)).toBe("wxexi");
});

test("encrypt plaintext (negative key)", () => {
  expect(caesarCipher("state", -4)).toBe("opwpa");
});
