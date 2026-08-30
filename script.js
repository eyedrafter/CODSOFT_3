// ---------------------------------------------------------
// RS-19 Desk Calculator
// Plain JS arithmetic engine — no eval(), no dependencies.
// ---------------------------------------------------------

(function () {
  "use strict";

  var displayEl = document.getElementById("display");
  var expressionEl = document.getElementById("expression");
  var operatorTag = document.getElementById("operatorTag");

  var state = {
    currentInput: "0",
    previousValue: null,
    operator: null,
    overwrite: true,
    errored: false
  };

  function roundResult(n) {
    // trims long floating point tails (e.g. 0.1 + 0.2) without
    // touching genuinely large/small results.
    return Math.round((n + Number.EPSILON) * 1e10) / 1e10;
  }

  function render() {
    displayEl.textContent = state.currentInput;
    displayEl.classList.toggle("is-error", state.errored);
    operatorTag.textContent = state.operator ? state.operator : "";

    if (state.operator && state.previousValue !== null && !state.errored) {
      expressionEl.textContent = String(state.previousValue) + " " + state.operator;
    } else {
      expressionEl.textContent = "\u00A0";
    }
  }

  function allClear() {
    state.currentInput = "0";
    state.previousValue = null;
    state.operator = null;
    state.overwrite = true;
    state.errored = false;
    render();
  }

  function inputDigit(d) {
    if (state.errored) {
      allClear();
    }
    if (state.overwrite) {
      state.currentInput = d === "." ? "0." : d;
      state.overwrite = false;
      render();
      return;
    }
    if (state.currentInput.replace("-", "").replace(".", "").length >= 14) {
      return; // keep the display sane
    }
    if (d === ".") {
      if (state.currentInput.indexOf(".") !== -1) return;
      state.currentInput += ".";
    } else {
      state.currentInput = state.currentInput === "0" ? d : state.currentInput + d;
    }
    render();
  }

  function compute() {
    if (state.operator === null || state.previousValue === null) return;

    var prev = state.previousValue;
    var curr = parseFloat(state.currentInput);
    var result;

    switch (state.operator) {
      case "+":
        result = prev + curr;
        break;
      case "\u2212": // minus sign used on the key
        result = prev - curr;
        break;
      case "\u00D7":
        result = prev * curr;
        break;
      case "\u00F7":
        if (curr === 0) {
          showError();
          return;
        }
        result = prev / curr;
        break;
      default:
        return;
    }

    state.currentInput = String(roundResult(result));
    state.previousValue = null;
    state.operator = null;
    state.overwrite = true;
  }

  function chooseOperator(op) {
    if (state.errored) return;

    if (state.operator !== null && !state.overwrite) {
      compute();
      if (state.errored) return;
    }

    state.previousValue = parseFloat(state.currentInput);
    state.operator = op;
    state.overwrite = true;
    render();
  }

  function handleEquals() {
    if (state.errored || state.operator === null) return;
    compute();
    render();
  }

  function backspace() {
    if (state.errored) {
      allClear();
      return;
    }
    if (state.overwrite) return;

    var isNegativeSingleDigit =
      state.currentInput.length === 2 && state.currentInput.charAt(0) === "-";

    if (state.currentInput.length <= 1 || isNegativeSingleDigit) {
      state.currentInput = "0";
      state.overwrite = true;
    } else {
      state.currentInput = state.currentInput.slice(0, -1);
    }
    render();
  }

  function toggleSign() {
    if (state.errored || state.currentInput === "0") return;
    state.currentInput = state.currentInput.charAt(0) === "-"
      ? state.currentInput.slice(1)
      : "-" + state.currentInput;
    render();
  }

  function applyPercent() {
    if (state.errored) return;
    var curr = parseFloat(state.currentInput);
    if (isNaN(curr)) return;

    var result;
    if (state.operator !== null && state.previousValue !== null) {
      result = state.previousValue * (curr / 100);
    } else {
      result = curr / 100;
    }
    state.currentInput = String(roundResult(result));
    state.overwrite = true;
    render();
  }

  function showError() {
    state.errored = true;
    state.currentInput = "Error";
    state.previousValue = null;
    state.operator = null;
    state.overwrite = true;
    render();
  }

  // ----- button wiring -----
  var keys = document.querySelectorAll(".key");
  for (var i = 0; i < keys.length; i++) {
    keys[i].addEventListener("click", function () {
      var btn = this;
      if (btn.dataset.num !== undefined) {
        inputDigit(btn.dataset.num);
        return;
      }
      var action = btn.dataset.action;
      if (action === "decimal") inputDigit(".");
      else if (action === "operator") chooseOperator(btn.dataset.op);
      else if (action === "equals") handleEquals();
      else if (action === "all-clear") allClear();
      else if (action === "backspace") backspace();
      else if (action === "sign") toggleSign();
      else if (action === "percent") applyPercent();
    });
  }

  // ----- keyboard support -----
  var keyMap = { "*": "\u00D7", "/": "\u00F7", "-": "\u2212", "+": "+" };

  function flashKey(selector) {
    var btn = document.querySelector(selector);
    if (!btn) return;
    btn.classList.add("is-active");
    setTimeout(function () {
      btn.classList.remove("is-active");
    }, 120);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key >= "0" && e.key <= "9") {
      inputDigit(e.key);
      flashKey('[data-num="' + e.key + '"]');
    } else if (e.key === ".") {
      inputDigit(".");
    } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
      e.preventDefault();
      var op = keyMap[e.key];
      chooseOperator(op);
      flashKey('[data-op="' + op + '"]');
    } else if (e.key === "Enter" || e.key === "=") {
      e.preventDefault();
      handleEquals();
      flashKey('[data-action="equals"]');
    } else if (e.key === "Backspace") {
      backspace();
      flashKey('[data-action="backspace"]');
    } else if (e.key === "Escape") {
      allClear();
      flashKey('[data-action="all-clear"]');
    } else if (e.key === "%") {
      applyPercent();
      flashKey('[data-action="percent"]');
    }
  });

  render();
})();
