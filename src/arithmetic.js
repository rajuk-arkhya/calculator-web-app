export function calculate(first, operation, second) {
  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    throw new Error("Enter valid, finite numbers.");
  }

  let result;

  switch (operation) {
    case "add":
      result = first + second;
      break;
    case "subtract":
      result = first - second;
      break;
    case "multiply":
      result = first * second;
      break;
    case "divide":
      if (second === 0) {
        throw new Error(
          "Cannot divide by zero. Enter a non-zero second number.",
        );
      }
      result = first / second;
      break;
    default:
      throw new Error("Choose a valid operation.");
  }

  if (!Number.isFinite(result)) {
    throw new Error("The result is too large. Try smaller numbers.");
  }

  return result;
}
