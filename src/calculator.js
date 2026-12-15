const calculator = (() => {
  const sum = (num1, num2) => {
    if (typeof num1 == "string" || typeof num2 == "string")
      throw new Error("Use integers instead of strings!");
    return num1 + num2;
  };

  const subtract = (num1, num2) => {
    if (typeof num1 == "string" || typeof num2 == "string")
      throw new Error("Use integers instead of strings!");
    return num1 - num2;
  };

  return { sum, subtract };
})();

export { calculator };
