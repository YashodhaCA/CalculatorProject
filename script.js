const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const equalButton = document.querySelector(".equal");
const clearButton = document.getElementById("clear");
const backspaceButton = document.getElementById("backspace");

let currentExpression = "";

// Number buttons
numberButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentExpression += button.innerText;
    display.value = currentExpression;
  });
});

// Operator buttons
operatorButtons.forEach(button => {
  button.addEventListener("click", () => {
    let op = button.innerText;

    if (op === "^2") {
      try {
        currentExpression = Math.pow(eval(currentExpression), 2).toString();
        display.value = currentExpression;
      } catch {
        display.value = "Error";
        currentExpression = "";
      }
    } else if (op === "√") {
      try {
        currentExpression = Math.sqrt(eval(currentExpression)).toString();
        display.value = currentExpression;
      } catch {
        display.value = "Error";
        currentExpression = "";
      }
    } else {
      currentExpression += op;
      display.value = currentExpression;
    }
  });
});

// Equal
equalButton.addEventListener("click", () => {
  try {
    display.value = eval(currentExpression);
    currentExpression = display.value;
  } catch {
    display.value = "Error";
    currentExpression = "";
  }
});

// Clear
clearButton.addEventListener("click", () => {
  currentExpression = "";
  display.value = "";
});

// Backspace
backspaceButton.addEventListener("click", () => {
  currentExpression = currentExpression.slice(0, -1);
  display.value = currentExpression;
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  const allowedKeys = "0123456789.+-*/%";
  if (allowedKeys.includes(e.key)) {
    currentExpression += e.key;
    display.value = currentExpression;
  } else if (e.key === "Enter") {
    equalButton.click();
  } else if (e.key === "Backspace") {
    backspaceButton.click();
  } else if (e.key === "Escape") {
    clearButton.click();
  }
});
