function capitalize(string) {
  const trimmedString = string
    .split(" ")
    .filter((item) => item)
    .join(" ");
  const firstCharacter = trimmedString[0];
  const remainingCharacters = trimmedString.slice(1);

  return firstCharacter.toUpperCase() + remainingCharacters;
}

export { capitalize };
