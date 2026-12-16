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

  let text;
  if (encrypt)
    text = encode(
      plainTextAlphabet,
      cipherTextAlphabet,
      splitString,
      shift,
      caseTracker,
    );
  else
    text = decode(
      cipherTextAlphabet,
      plainTextAlphabet,
      splitString,
      shift,
      caseTracker,
    );
  return text;
}

function shiftToLeft(array, num) {
  if (num < 0) num = num * -1;
  for (let i = 0; i < num; i++) array.push(array.shift());
}

function shiftToRight(array, num) {
  if (num < 0) num = num * -1;
  for (let i = 0; i < num; i++) array.unshift(array.pop());
}

function encode(
  firstAlphabet,
  secondAlphabet,
  splitString,
  shift,
  caseTracker,
) {
  if (shift > 0) shiftToLeft(secondAlphabet, shift);
  else shiftToRight(secondAlphabet, shift);

  let encryptedText = [];

  splitString.forEach((char) => {
    const index = firstAlphabet.indexOf(char.toUpperCase());
    if (index === -1) {
      encryptedText.push(char);
      return;
    }
    encryptedText.push(secondAlphabet[index]);
  });

  //   Map through encrypted text to match cases of the string
  encryptedText = encryptedText.map((char, index) =>
    caseTracker[index] == "L" ? char.toLowerCase() : char,
  );

  return encryptedText.join("");
}

function decode(
  firstAlphabet,
  secondAlphabet,
  splitString,
  shift,
  caseTracker,
) {
  if (shift < 0) shiftToLeft(secondAlphabet, shift);
  else shiftToRight(secondAlphabet, shift);

  let decryptedText = [];

  splitString.forEach((char) => {
    const index = firstAlphabet.indexOf(char.toUpperCase());
    if (index === -1) {
      decryptedText.push(char);
      return;
    }
    decryptedText.push(secondAlphabet[index]);
  });

  //   Map through encrypted text to match cases of the string
  decryptedText = decryptedText.map((char, index) =>
    caseTracker[index] == "L" ? char.toLowerCase() : char,
  );

  return decryptedText.join("");
}

export { caesarCipher };
