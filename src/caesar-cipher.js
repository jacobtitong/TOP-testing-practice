function caesarCipher(
  string,
  key,
  encrypt = true,
  alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
) {
  const lengthOfAlphabet = alphabet.length;
  const shift = key > lengthOfAlphabet ? key - lengthOfAlphabet : key;
  const plainTextAlphabet = alphabet.split("");
  const cipherTextAlphabet = alphabet.split("");
  const splitString = string.split("");
  const caseTracker = splitString.map((char, index) =>
    splitString[index] == char.toLowerCase() ? "L" : "U",
  );

  if (shift > 0) shiftToLeft(cipherTextAlphabet, shift);
  else shiftToRight(cipherTextAlphabet, shift);

  let encryptedText = [];

  splitString.forEach((char) => {
    const index = plainTextAlphabet.indexOf(char.toUpperCase());
    if (index === -1) {
      encryptedText.push(char);
      return;
    }
    encryptedText.push(cipherTextAlphabet[index]);
  });

  //   Map through encrypted text to match cases of the string
  encryptedText = encryptedText.map((char, index) =>
    caseTracker[index] == "L" ? char.toLowerCase() : char,
  );

  return encryptedText.join("");
}

function shiftToLeft(array, num) {
  for (let i = 0; i < num; i++) array.push(array.shift());
}

function shiftToRight(array, num) {
  for (let i = 0; i < num * -1; i++) array.unshift(array.pop());
}

export { caesarCipher };
