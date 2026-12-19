# Changing the page with JavaScript: my answers

## 1. A classmate wants to add a line to the list `<ul id="cart-list">`. What happens when this code runs? Why? What do they change?

 document.querySelector("cart-list") searches for an HTML tag named <cart-list>, not an element with id="cart-list". It returns null, so list.append(line) throws a TypeError because you cannot call .append() on null.


```js
const list = document.querySelector("cart-list");
const line = document.createElement("li");
line.textContent = "ruler RM3";
list.append(line);
```


## 2. A classmate wants to show "eraser RM2" as a new line in the list `<ul id="cart-list">`. The page shows no new line, and the Console shows no error. Why? What do they add?

: document.createElement("li") builds the <li> in memory, and console.log(line.textContent) logs "eraser RM2" with no errors. However, the node is never inserted into #cart-list on the page.

What to change: Append line to list:

```js
const list = document.querySelector("#cart-list");
const line = document.createElement("li");
line.textContent = "eraser RM2";
console.log(line.textContent);
```


## 3. The page has a list `<ul id="cart-list">` with three `<li>` elements. A classmate wants all three lines to get the class `bargain`, but only the first one gets it. Why? How do they give the class to all three?

 document.querySelector("#cart-list li") returns only the first matching <li> inside #cart-list, so only that first item receives the bargain class.

What to change: Use querySelectorAll and loop through all matching elements:


const lines = document.querySelectorAll("#cart-list li");
lines.forEach(function (line) {
  line.classList.add("bargain");
});


```js
const line = document.querySelector("#cart-list li");
line.classList.add("bargain");
```


## 4. A customer types their name in a form, and the page shows it in a heading. A classmate's code is below. The customer types `<b>Ali</b>`. What does the heading show? Why?

: Assigning to .textContent escapes HTML characters and treats the string strictly as plain text. The heading displays Welcome, <b>Ali</b> with literal <b> tags rather than bold text.


```js
const title = document.querySelector("#title");
const customerName = "<b>Ali</b>";
title.textContent = "Welcome, " + customerName;
```


## 5. This function shows the names of the items in the list `<ul id="cart-list">`. The page starts with an empty list. How many lines does the list show after the three calls? Why? What do they change, so that the list shows only the items of the last call?

: Each call to showNames adds new <li> elements onto whatever is already inside #cart-list. Running ["pen", "bag"] (2), then ["pen"] (1), then ["ruler", "pencil"] (2) produces 5 lines in total (pen, bag, pen, ruler, pencil).

What to change: Clear the list at the beginning of showNames before adding the new items:


function showNames(names) {
  list.replaceChildren();
  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

```js
const list = document.querySelector("#cart-list");

function showNames(names) {
  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]);
```


## 6. In the challenge, `showShelf(cart, maxPrice)` shows each item that costs `maxPrice` or less in the list `#shelf`, and changes the heading `#shelf-title` to `Bargains (2)`, with the number of items on the shelf. A classmate's version writes the heading with this line. Which calls in this table give a wrong heading with their version? What do they show?

: The first two calls give the wrong heading because cart.length counts every item in the cart (4), not the items that cost maxPrice or less (2 and 0). Instead, set the heading using the count of filtered/displayed items (for example, matches.length after filtering cart by item.price <= maxPrice).

```js
shelfTitle.textContent = "Bargains (" + cart.length + ")";
```

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | The shelf shows | The heading |
| --- | --- | --- |
| `showShelf(cart, 10)` | pen RM5, pencil RM8 | `Bargains (2)` |
| `showShelf(cart, 4)` | No bargains today | `Bargains (0)` |
| `showShelf([], 10)` | No bargains today | `Bargains (0)` |
| `showShelf(cart, 30)` | all four items | `Bargains (4)` |