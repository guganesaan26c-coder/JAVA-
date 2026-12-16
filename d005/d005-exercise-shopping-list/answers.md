# Shopping list: my answers

## 1. What did the list and the message show after each of the seven actions in Part 1?


## 2. What did the list and the message show after each of the eight actions in "Extra rules"?


## 3. A classmate's Clear button is below. The list has `rice` and `tea`. The user clicks Clear, then types `milk` and clicks Add. What does the list show after each action? Why? What do they change?

```js
clearButton.addEventListener("click", function () {
  shoppingList.replaceChildren();
  message.textContent = "List cleared.";
});
```


## 4. A classmate's `renderItems()` is below. The user adds `rice`, then `tea`, then `milk`. How many lines does the list show after the third Add? Why? What do they change?

```js
function renderItems() {
  items.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item;
    shoppingList.append(line);
  });
}
```

