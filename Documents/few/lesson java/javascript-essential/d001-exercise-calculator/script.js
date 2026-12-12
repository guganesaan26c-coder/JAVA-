function basicCalculator(firstNumber, secondNumber, operation) {
  // Return a number for a supported operation or null for an invalid case.
  switch (operation) {
    case "add":
      return firstNumber + secondNumber;
    case "subtract":
      return firstNumber - secondNumber;
    case "multiply":
      return firstNumber * secondNumber;
    case "divide":
      if (secondNumber === 0) {
        return "Cannot divide by zero";
      }
      return firstNumber / secondNumber;
      case "average":
      return (firstNumber + secondNumber) / 2;
    default:
      return "Unknown operation";
  }
}

console.log(basicCalculator(10, 5, "add")); 
console.log(basicCalculator(10, 5, "subtract")); 
console.log(basicCalculator(10, 5, "multiply")); 
console.log(basicCalculator(10, 5, "divide")); 
console.log(basicCalculator(10, 0, "divide")); 
console.log(basicCalculator(10, 5, "power")); 

console.log(basicCalculator(10, 5, "average"));
console.log(basicCalculator(10, 0, "average"));
console.log(basicCalculator(10, 0, "divide"));
console.log(basicCalculator(10, 5, "power"));
console.log(basicCalculator(10, 5, "Add"));