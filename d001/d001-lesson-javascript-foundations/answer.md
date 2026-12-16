# JavaScript foundations: my answers

## 1. After this code, what value does each name point to? Explain in your own words what each line does.

=price=15

=old price=21

Your explanation of lines 2 and 3 must say why `oldPrice` does not change when `price` changes.

1. let price = 20; – Creates a variable called price and gives it the value 20.
2. let oldPrice = price; – Copies the current value of price (20) into oldPrice. They

```js
let price = 20;
let oldPrice = price;
price = price - 5;
oldPrice = price + 1;
```


## 2. What are the two lines of output? Why is `total` not 41?

5
NaN

```js
function getFee(subtotal) {
  if (subtotal < 50) {
    console.log(5);
  } else {
    console.log(0);
  }
}

const total = 36 + getFee(36);
console.log(total);
```


## 3. The shop changes its rule to "free delivery for more than 50". What do you change in this function? Which of these calls change their result?

if (subtotal >= 50)

Function call	Old result	New result
calculateOrderTotal(10, 5)	RM50	RM55
calculateOrderTotal(49, 1)	RM54	RM54
calculateOrderTotal(51, 1)	RM51	RM51
calculateOrderTotal(25, 2)	RM50	RM55

The function calculates what a customer pays. `unitPrice` is the price of one item, and
`quantity` is the number of items. Delivery costs RM5, and it is free when the order is RM50 or
more. For a quantity of 0 or less, the function returns `null`.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

The calls: `calculateOrderTotal(10, 5)`, `calculateOrderTotal(49, 1)`,
`calculateOrderTotal(51, 1)` and `calculateOrderTotal(25, 2)`.


## 4. A classmate moves the guard below the free-delivery check. For a unit price of 0 or more, does any call now give a wrong result? Give the call, or explain why no such call exists.

=no,there is no call that gives a wrong result when the unit price is 0 or more.

If the quantity is 0 or less, the subtotal cannot reach RM50 when the unit price is non-negative.

This is the original function. It calculates what a customer pays: delivery costs RM5, and it is
free when the order is RM50 or more. The first `if` is the guard: it returns `null` for a quantity
of 0 or less, because that is not an order.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

This is the classmate's version:

```js
function calculateOrderTotal(unitPrice, quantity) {
  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  if (quantity <= 0) {
    return null;
  }

  return subtotal + 5;
}
```


## 5. What happens when you call `calculateOrderTotal(12, 3)` with this version? How do you fix it?

It produces a ReferenceError because subtotal is declared inside the if block and cannot be accessed outside that bloc


```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity > 0) {
    const subtotal = unitPrice * quantity;
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```


## 6. The shop changes the delivery fee. Which subtotals must you test, and what fee do you expect for each?

At RM50:

49: Delivery costs RM5. It is the last subtotal before the fee changes.

50: Delivery is free. It is the first subtotal with the new fee.

These are the new delivery fees:

- A subtotal below RM30: delivery costs RM8.
- A subtotal from RM30 to RM49: delivery costs RM5.
- A subtotal of RM50 or more: delivery is free.

The fee changes at two places: at RM30 and at RM50. Here is the answer for RM30:

- 29: delivery costs RM8. 29 is the last subtotal before the fee changes.
- 30: delivery costs RM5. 30 is the first subtotal with the new fee.

Write the answer for RM50 in the same way.


## 7. A classmate puts the member check before the guard. Which call in the table gives a wrong result? What does it return, and why?

the wrong call is 

calculateMemberTotal(12, 0, true)

In the challenge, you wrote `calculateMemberTotal(unitPrice, quantity, isMember)` with these
rules:

- Members always get free delivery. Other customers pay RM5 for delivery, and it is free
  when the order is RM50 or more.
- For an order of 10 items or more, each item costs RM1 less.
- The limit for free delivery (RM50) applies to the subtotal after that discount.
- A quantity of 0 or less is not an order, also for a member. The function returns `null`.

The guard is the check that returns `null` for a quantity of 0 or less. The member check is the
check that returns the subtotal, with no delivery, when `isMember` is `true`.

| Call | Result |
| --- | --- |
| `calculateMemberTotal(12, 3, false)` | 41 |
| `calculateMemberTotal(12, 3, true)` | 36 |
| `calculateMemberTotal(12, 0, true)` | `null` |
| `calculateMemberTotal(6, 9, false)` | 54 |
| `calculateMemberTotal(6, 10, false)` | 50 |
| `calculateMemberTotal(5, 10, false)` | 45 |
| `calculateMemberTotal(5, 10, true)` | 40 |