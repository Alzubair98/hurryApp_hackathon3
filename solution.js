const problemArray = [1, 2, 3, 5, 6, 10, 11, 16];

const solutionFunction = (array) => {
  let gaps = [];
  let missingCount = 0;
  let longestGap = null;

  let gapsLen = 0;
  let longestSize = 0;

  let arrayLength = array.length;

  if (arrayLength === 0) {
    return { gaps, longestGap, missingCount };
  }

  let preValue = array[0];

  for (var i = 1; i < arrayLength; i++) {
    let curValue = array[i];
    let different = curValue - preValue;

    if (different > 1) {
      let start = preValue + 1;
      let end = curValue - 1;

      gaps[gapsLen] = [start, end];
      gapsLen = gapsLen + 1;

      let size = end - start + 1;
      missingCount = missingCount + size;

      if (size > longestSize) {
        longestSize = size;
        longestGap = [start, end];
      }
    }
    preValue = curValue;
  }

  return {
    gaps,
    longestGap,
    missingCount,
  };
};

let result = solutionFunction(problemArray);
console.log(result);
