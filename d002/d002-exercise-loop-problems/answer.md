# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?
55
30
helloworldinjavascript
3
00
0
0

## 2. What was the output of the nine calls in "Extra rules"?
4
0
8
-4
hello world in javascript
one

0
0

## 3. A classmate's `sumArray` must return the sum of all the numbers in the array. What does `sumArray([1, 2, 3])` print with this version? In which iteration does it go wrong, and why? Which character do you change to fix it?

the out put is nan

for (let index = 0; index < numbers.length; index += 1)

```js
function sumArray(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index += 1) {
    total = total + numbers[index];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));
```


## 4. A classmate's function must return how many items of `letters` are exactly the same as `specificLetter`. What happens when you call it? Why? How do you fix it?

The function produces a ReferenceError because count is declared inside the loop and cannot be accessed outside the loop.

let count = 0; is declared inside the for loop block ({ ... }). Bcs let is block-scoped, count only exists inside that loop and cannot be accessed by return count; outside of it. Furthermore, even if it were accessible, declaring it inside the loop would reset count back to 0 on every iteration

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  for (let index = 0; index < letters.length; index += 1) {
    let count = 0;
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```
function countSpecificLetterFrequency(letters, specificLetter) {
  let count = 0;
  for (let index = 0; index < letters.length; index += 1) {
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}
