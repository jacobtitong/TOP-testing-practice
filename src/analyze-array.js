function analyzeArray(arr) {
  if (!arr.length) throw new Error("Error: empty array");
  const length = arr.length;
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const average =
    arr.reduce((accumulator, currentValue) => accumulator + currentValue) /
    length;

  return { average, min, max, length };
}

export { analyzeArray };
