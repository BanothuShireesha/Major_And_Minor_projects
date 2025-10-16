document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("display");
  const numberButtons = document.querySelectorAll("[data-num]");
  const operatorButtons = document.querySelectorAll("[data-op]");
  const clearButton = document.getElementById("clear");
  const equalsButton = document.getElementById("equals");
  const historyList = document.getElementById("history-list");
  const clearHistoryButton = document.getElementById("clear-history");

  let expression = "";

  // Start with blinking cursor
  display.innerText = "";
  display.classList.add("cursor");

  // ===== NUMBER BUTTONS =====
  numberButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      expression += btn.innerText;
      display.innerText = expression;
      display.classList.remove("cursor"); // hide cursor when typing
    });
  });

  // ===== OPERATOR BUTTONS =====
  operatorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const op = btn.dataset.op;

      if (op === "**2") {
        if (expression) {
          try {
            let value = eval(expression);
            let squared = Math.pow(value, 2);
            display.innerText = squared;
            expression = squared.toString();
            display.classList.remove("cursor");
            addToHistory(`${value}² = ${squared}`);
          } catch {
            display.innerText = "Error";
            expression = "";
            display.classList.add("cursor");
          }
        }
      } else {
        if (expression && !/[+\-*/%]$/.test(expression)) {
          expression += op;
          display.innerText = expression;
          display.classList.remove("cursor");
        }
      }
    });
  });

  // ===== EQUAL BUTTON =====
  equalsButton.addEventListener("click", () => {
    if (!expression) return;
    try {
      let result = eval(expression);
      display.innerText = result;
      addToHistory(`${expression} = ${result}`);
      expression = result.toString();
      display.classList.remove("cursor");
    } catch {
      display.innerText = "Error";
      expression = "";
      display.classList.add("cursor");
    }
  });

  // ===== AC BUTTON =====
  clearButton.addEventListener("click", () => {
    expression = "";
    display.innerText = "";
    display.classList.add("cursor");
  });

  // ===== HISTORY FUNCTIONS =====
  function addToHistory(entry) {
    const li = document.createElement("li");
    li.textContent = entry;
    historyList.prepend(li);
    saveHistory(entry);
  }

  function saveHistory(entry) {
    let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
    history.unshift(entry);
    if (history.length > 10) history.pop();
    localStorage.setItem("calcHistory", JSON.stringify(history));
  }

  function loadHistory() {
    let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
    history.forEach((entry) => {
      const li = document.createElement("li");
      li.textContent = entry;
      historyList.appendChild(li);
    });
  }

  loadHistory();

  clearHistoryButton.addEventListener("click", () => {
    historyList.innerHTML = "";
    localStorage.removeItem("calcHistory");
  });
});
