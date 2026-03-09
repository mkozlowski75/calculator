const display = document.getElementById("display");

const state = {
  current: "0",
  previous: null,
  operator: null,
  justEvaluated: false,
};

const operatorMap = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => (b === 0 ? null : a / b),
  power: (a, b) => a ** b,
};

function formatResult(value) {
  const rounded = Number.parseFloat(value.toFixed(10));
  return String(rounded);
}

function updateDisplay(text = state.current) {
  display.textContent = text;
}

function inputDigit(digit) {
  if (state.justEvaluated) {
    state.current = digit;
    state.justEvaluated = false;
    updateDisplay();
    return;
  }

  state.current = state.current === "0" ? digit : state.current + digit;
  updateDisplay();
}

function clearAll() {
  state.current = "0";
  state.previous = null;
  state.operator = null;
  state.justEvaluated = false;
  updateDisplay();
}

function applyPercent() {
  const currentValue = Number(state.current);
  let result = currentValue / 100;

  // Match common calculator behavior for + and - where percent is relative to previous value.
  if (
    state.previous !== null &&
    (state.operator === "add" || state.operator === "subtract")
  ) {
    result = (Number(state.previous) * currentValue) / 100;
  }

  state.current = formatResult(result);
  state.justEvaluated = false;
  updateDisplay();
}

function compute() {
  if (state.previous === null || state.operator === null) {
    return;
  }

  const a = Number(state.previous);
  const b = Number(state.current);
  const result = operatorMap[state.operator](a, b);

  if (result === null) {
    updateDisplay("Error");
    state.current = "0";
    state.previous = null;
    state.operator = null;
    state.justEvaluated = true;
    return;
  }

  state.current = formatResult(result);
  state.previous = null;
  state.operator = null;
  state.justEvaluated = true;
  updateDisplay();
}

function setOperator(nextOperator) {
  if (state.operator && state.previous !== null && !state.justEvaluated) {
    compute();
  }

  state.previous = state.current;
  state.operator = nextOperator;
  state.current = "0";
  state.justEvaluated = false;
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const digit = target.dataset.digit;
  const action = target.dataset.action;
  const operator = target.dataset.operator;

  if (digit) {
    inputDigit(digit);
    return;
  }

  if (action === "clear") {
    clearAll();
    return;
  }

  if (action === "equals") {
    compute();
    return;
  }

  if (action === "percent") {
    applyPercent();
    return;
  }

  if (operator) {
    setOperator(operator);
  }
});

updateDisplay();
