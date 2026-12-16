# Basic calculator: my answers

## 1. What was the output of the required tests, before the extra rules?
15
5
50
2
null
null

## 2. What was the output of the five calls in "Extra rules"?
7.5
5
cannot divide by zero
unknown operation
unknown operation

## 3. A classmate checks for zero first. What does `basicCalculator(10, 0, "add")` return? Is that right? Where must the check for zero go?

 The check for zero must go inside the "divide" block, right before return firstNumber / secondNumber;. Dividing by zero is the only operation where a 0 divisor causes an error.


```js
function basicCalculator(firstNumber, secondNumber, operation) {
  if (secondNumber === 0) {
    return null;
  }
  if (operation === "add") {
    return firstNumber + secondNumber;
  }
  if (operation === "subtract") {
    return firstNumber - secondNumber;
  }
  if (operation === "multiply") {
    return firstNumber * secondNumber;
  }
  if (operation === "divide") {
    return firstNumber / secondNumber;
  }
  return null;
}
```
