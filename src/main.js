import { calculate } from "./arithmetic.js";
import "./styles.css";

const form = document.querySelector("#calculator-form");
const firstNumber = document.querySelector("#first-number");
const secondNumber = document.querySelector("#second-number");
const operation = document.querySelector("#operation");
const result = document.querySelector("#result");
const error = document.querySelector("#error");

function clearFeedback() {
  result.value = "—";
  error.textContent = "";
  error.hidden = true;
}

form.addEventListener("input", clearFeedback);
form.addEventListener("change", clearFeedback);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFeedback();

  try {
    if (firstNumber.value === "" || secondNumber.value === "") {
      throw new Error("Enter both numbers to calculate.");
    }

    result.value = String(
      calculate(
        firstNumber.valueAsNumber,
        operation.value,
        secondNumber.valueAsNumber,
      ),
    );
  } catch (calculationError) {
    error.textContent = calculationError.message;
    error.hidden = false;
  }
});
