# Temperature converter: my answers

# 1. What was the output of the required tests, before the extra rules?
86
32.22222
32
null

## 2. What was the output of the six calls in "Extra rules"?
212
-40
-459.67
null
null
null
## 3. A classmate's version gives 86 for `temperatureConverter(30, "C")`, but a wrong result for `temperatureConverter(90, "F")`. What does it return, and which line is wrong? Why is the first formula correct without brackets?

return temperature - 32 * 5 / 9;

```js
function temperatureConverter(temperature, unit) {
  if (unit === "C") {
    return temperature * 9 / 5 + 32;
  }
  if (unit === "F") {
    return temperature - 32 * 5 / 9;
  }
  return null;
}
```


## 4. Why is 0 a valid input for your function, but not for the shop function below?

 0 is valid in temperatureConverter: On temperature scales like Celsius and Fahrenheit, 0 is a real, measurable temperature (such as the freezing point of water at 0°C), not "nothing" or missing data.

In temperature scales (Celsius and Fahrenheit), 0 is an actual, valid measurement (the freezing point of water in Celsius). It represents a real physical state, not the absence of data.

Your function accepts a temperature of 0: `temperatureConverter(0, "C")` returns 32.

The function below calculates what a customer pays in an online shop. `unitPrice` is the price
of one item, and `quantity` is the number of items in the order. Delivery costs RM5, and it is
free when the order is RM50 or more. For a quantity of 0, the function returns `null`, not a
price.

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

Both functions get the number 0. Explain why 0 is a real input for one function, and why the
other function rejects it.