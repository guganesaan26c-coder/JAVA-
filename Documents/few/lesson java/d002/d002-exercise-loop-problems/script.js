function sumArray(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

function sumEvenNumbers(numbers) {
  let sum = 0;
  for (const number of numbers) {
    if (number % 2 === 0) {
      sum += number;
    }
  }
  return sum;
}

function concatenateStrings(strings) {
  let result = "";
  for (const string of strings) {
    result += string;
  }
  return result;
}

function countSpecificLetterFrequency(letters, specificLetter) {
  let count = 0;
  for (const letter of letters) {
    if (letter === specificLetter) {
      count++;
    }
  }
  return count;
}

console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 30
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"])); 
console.log(
countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a")); 
console.log(sumArray([])); 
console.log(sumEvenNumbers([1, 3, 5])); 
console.log(concatenateStrings([])); 
console.log(countSpecificLetterFrequency(["b", "c"], "a"));                

console.log(sumArray([1, "2", 3]));
console.log(sumArray(["a", "b"]));
console.log(sumEvenNumbers([2, "4", 6]));
console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(concatenateStrings(["one"]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
console.log(countSpecificLetterFrequency([], "a"));