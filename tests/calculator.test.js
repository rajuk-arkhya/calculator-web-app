import { beforeEach, describe, expect, it, vi } from "vitest";
import { getByLabelText, getByRole, queryByRole } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import page from "../index.html?raw";

let user;

beforeEach(async () => {
  vi.resetModules();
  document.body.innerHTML = new DOMParser().parseFromString(
    page,
    "text/html",
  ).body.innerHTML;
  await import("../src/main.js");
  user = userEvent.setup();
});

function control(label) {
  return getByLabelText(document.body, label);
}

function calculateButton() {
  return getByRole(document.body, "button", { name: "Calculate" });
}

function resultOutput() {
  return getByRole(document.body, "status", { name: "Result" });
}

describe("calculator UI", () => {
  it.each([
    ["add", "8.5"],
    ["subtract", "4.5"],
    ["multiply", "13"],
    ["divide", "3.25"],
  ])("shows the result for %s", async (operation, expected) => {
    await user.type(control("First number"), "6.5");
    await user.type(control("Second number"), "2");
    await user.selectOptions(control("Operation"), operation);
    await user.click(calculateButton());

    expect(resultOutput().value).toBe(expected);
    expect(queryByRole(document.body, "alert")).toBeNull();
  });

  it("shows division-by-zero feedback and recovers after correction", async () => {
    await user.type(control("First number"), "8");
    await user.type(control("Second number"), "0");
    await user.selectOptions(control("Operation"), "divide");
    await user.click(calculateButton());

    expect(getByRole(document.body, "alert").textContent).toBe(
      "Cannot divide by zero. Enter a non-zero second number.",
    );
    expect(resultOutput().value).toBe("—");

    await user.clear(control("Second number"));
    await user.type(control("Second number"), "2");
    await user.click(calculateButton());

    expect(resultOutput().value).toBe("4");
    expect(queryByRole(document.body, "alert")).toBeNull();
  });

  it("does not treat an empty operand as zero", async () => {
    await user.type(control("First number"), "8");
    await user.click(calculateButton());

    expect(getByRole(document.body, "alert").textContent).toBe(
      "Enter both numbers to calculate.",
    );
    expect(resultOutput().value).toBe("—");
  });

  it("submits with Enter and clears a stale result when an operand changes", async () => {
    await user.type(control("First number"), "-3");
    await user.type(control("Second number"), "2{Enter}");

    expect(resultOutput().value).toBe("-1");

    await user.type(control("First number"), "0");

    expect(resultOutput().value).toBe("—");
  });

  it("clears a stale result when the operation changes", async () => {
    await user.type(control("First number"), "3");
    await user.type(control("Second number"), "2");
    await user.click(calculateButton());
    await user.selectOptions(control("Operation"), "subtract");

    expect(resultOutput().value).toBe("—");
  });
});
