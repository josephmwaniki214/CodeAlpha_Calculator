const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

// Handle calculator button clicks
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.value === "clear") {
      display.value = "";
    } else if (button.dataset.value === "equals") {
      display.value = calculate(display.value);
    } else {
      display.value += button.dataset.value;
    }
  });
});

// Calculate the expression safely
function calculate(expression) {
  // 1. Check for an empty expression
  if (expression.trim() === "") {
    return "Error";
  }

  // 2. Reject characters that are not permitted
  if (!/^[0-9+\-*/.\s]+$/.test(expression)) {
    return "Error";
  }

  // 3. Create our arrays and temporary variable
  let numbers = [];
  let operators = [];
  let number = "";

  // 4. Scan the expression character by character
  for (let i = 0; i < expression.length; i++) {
    let character = expression.charAt(i);

    // Ignore whitespace
    if (/\s/.test(character)) {
      continue;
    }

    // Collect digits and decimal points
    if ((character >= "0" && character <= "9") || character === ".") {
      number = number + character;
    } else if ("+-*/".includes(character)) {
      // Make sure an operator has a number before it
      if (number === "") {
        return "Error";
      }

      let parsedNumber = Number(number);

      if (!Number.isFinite(parsedNumber)) {
        return "Error";
      }

      numbers.push(parsedNumber);
      operators.push(character);

      // Empty the temporary number
      number = "";
    } else {
      return "Error";
    }
  }

  // 5. Collect the final number after the loop
  if (number === "") {
    return "Error";
  }

  let parsedNumber = Number(number);

  if (!Number.isFinite(parsedNumber)) {
    return "Error";
  }

  numbers.push(parsedNumber);

  // 6. Handle multiplication and division first
  for (let i = 0; i < operators.length; i++) {
    if (operators[i] === "*" || operators[i] === "/") {
      let result;

      if (operators[i] === "*") {
        result = numbers[i] * numbers[i + 1];
      } else {
        // Prevent division by zero
        if (numbers[i + 1] === 0) {
          return "Error";
        }

        result = numbers[i] / numbers[i + 1];
      }

      // Replace the two numbers with their result
      numbers.splice(i, 2, result);

      // Remove the operator
      operators.splice(i, 1);

      // Recheck the current position
      i--;
    }
  }

  // 7. Handle addition and subtraction
  for (let i = 0; i < operators.length; i++) {
    let result;

    if (operators[i] === "+") {
      result = numbers[i] + numbers[i + 1];
    } else if (operators[i] === "-") {
      result = numbers[i] - numbers[i + 1];
    } else {
      return "Error";
    }

    numbers.splice(i, 2, result);
    operators.splice(i, 1);

    i--;
  }

  // 8. Return the final answer
  return numbers[0];
}
