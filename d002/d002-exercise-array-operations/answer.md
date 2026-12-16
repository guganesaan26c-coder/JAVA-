# Array operations: my answers

## 1. In the required sequence, before the extra rules: does each method change `favoriteFoods`? What does it return? What does the array have after it?

| Method | Changes favoriteFoods? | Returns | Array after |
| --- | -| --- | --- |
| push |   yes   |                |New array length         |        
| pop |    yes|                   |Removed last item         |
| shift |  yes   |                |Removed first item         |
| unshift| yes   |                |New array length         |         |
| slice   |yes   |                |Array of removed items         |

## 2. What was the output of the lines in "Extra rules"?
The "Extra rules" code snippet is missing from your message. Paste those lines of code here, and I will give you the exact output!

## 3. A classmate wants the first two foods in a new array, and wants to keep `foods` as it is. What are the two lines of output? What went wrong, and which method must they use?

[ 'pizza', 'sushi' ]
[ 'laksa', 'cendol' ]

```js
const foods = ["pizza", "sushi", "laksa", "cendol"];
const firstTwo = foods.splice(0, 2);
console.log(firstTwo);
console.log(foods);
```


## 4. What happens on each line of this code? Why does the `push()` work, but line 4 does not?

• Line 1 (const foods = ["pizza", "sushi"];): Declares a constant variable foods and points it to a new array in memory containing two strings.
• Line 2 (foods.push("laksa");): Adds "laksa" to the end of that existing array.
• Line 3 (console.log(foods);): Logs [ 'pizza', 'sushi', 'laksa' ].
• Line 4 (foods = ["cendol"];): Throws a TypeError: Assignment to constant variable.
• Line 5 (console.log(foods);): Never runs because the script crashes at line 4
```js
const foods = ["pizza", "sushi"];
foods.push("laksa");
console.log(foods);
foods = ["cendol"];
console.log(foods);
```
