# Quiz application: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Test | Result |
| --- | --- |
| no answer chosen |  |
| Earth |  |
| Venus |  |
| Mercury |  |
| Mars |  |
| Earth, then Mercury | first: , then: |

## 2. What did the result paragraph show after each of the six actions in "Extra rules"?


## 3. A classmate's Submit listener is below. It works when an answer is chosen. What happens when the user clicks Submit with no answer chosen? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  const chosen = document.querySelector('input[name="answer"]:checked');
  result.textContent = checkAnswer(chosen.value);
});
```


## 4. A classmate counts the tries with the code below. The user chooses Earth and clicks Submit, then chooses Venus and clicks Submit. What does the result paragraph show after each click? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  let tries = 0;
  const chosen = document.querySelector('input[name="answer"]:checked');
  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }
  tries = tries + 1;
  result.textContent = checkAnswer(chosen.value) + " Tries: " + tries;
});
```

