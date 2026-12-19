# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?

Logged elements (heading, description, box, note): Each document.querySelector(...) call logs the matching HTML element in the Console if found, or null if no matching element exists.

Inside <div id="container"> in the Elements panel: If Part 1 creates a <button type="button">Click me</button> and appends it to #container, the Elements panel shows that <button type="button">Click me</button> child inside <div id="container"> (or empty if #container had no prior children and nothing was appended).


## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?


console.log(addButton("Save")) -> logs 1 (adds a "Save" button to #container).

console.log(addButton("")) -> logs 1 (empty string is skipped, so no button is added).

console.log(addButton("Cancel")) -> logs 2 (adds a "Cancel" button to #container).

console.log(removeById("box")) -> logs true and removes #box from the page.

console.log(removeById("box")) -> logs false because #box is already gone.

console.log(removeById("removable-note")) -> logs false if #removable-note was already removed in Part 1 (or true and removes it if it was still in the DOM).

console.log(removeById("heading")) -> logs true and removes an element with id="heading" if one exists, or false if the heading uses a tag like <h1> without id="heading".

## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?

bcs classList.add() expects a class name, not a CSS selector. Including the leading dot in ".is-blue" is invalid for a class token and throws a DOMException (SyntaxError) rather than adding the is-blue class, so #box.is-blue never matches and the box stays red.
```js
const box = document.querySelector("#box");
box.classList.add(".is-blue");
```


## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?

document.querySelectorAll("#removable-note") returns a NodeList, not a single element, and NodeList has no .remove() method. Calling notes.remove() throws a TypeError (notes.remove is not a function) in the Console.

```js
const notes = document.querySelectorAll("#removable-note");
notes.remove();
```


## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?

"heading" looks for a <heading> HTML tag rather than an element with id="heading", so document.querySelector("heading") returns null. Setting .textContent on null throws a TypeError in the Console (Cannot set properties of null (setting 'textContent')).


```js
const heading = document.querySelector("heading");
heading.textContent = "DOM Manipulation Challenge";
```

