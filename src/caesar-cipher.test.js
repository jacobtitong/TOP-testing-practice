import { caesarCipher } from "./caesar-cipher.js";

// Encryption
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

// Decryption
test("decrypt plaintext (default)", () => {
  expect(caesarCipher("Ildhyl aol Pklz vm Thyjo", 7, false)).toBe(
    "Beware the Ides of March",
  );
});

test("decrypt plaintext (punctuation preservation)", () => {
  expect(caesarCipher("Khoor, Zruog!", 3, false)).toBe("Hello, World!");
});

test("decrypt plaintext (case preservation)", () => {
  expect(caesarCipher("KhOOr", 3, false)).toBe("HeLLo");
});

test("decrypt plaintext (high number of key)", () => {
  expect(caesarCipher("aopz pz opno", 33, false)).toBe("this is high");
});

test("decrypt plaintext (low number of key)", () => {
  expect(caesarCipher("xlmw mw psa", 4, false)).toBe("this is low");
});

test("decrypt plaintext (positive key)", () => {
  expect(caesarCipher("wxexi", 4, false)).toBe("state");
});

test("decrypt plaintext (negative key)", () => {
  expect(caesarCipher("opwpa", -4, false)).toBe("state");
});
