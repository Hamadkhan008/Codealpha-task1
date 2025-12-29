const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

/* Calculator Logic */
buttons.forEach(button => {
  button.addEventListener("click", () => handleInput(button));
});

function handleInput(button) {
  const value = button.innerText;
  const action = button.dataset.action;

  if (action === "clear") {
    display.innerText = "0";
  } else if (action === "delete") {
    display.innerText = display.innerText.slice(0, -1) || "0";
  } else if (value === "=") {
    calculate();
  } else {
    append(value);
  }
}

function append(value) {
  display.innerText = display.innerText === "0" ? value : display.innerText + value;
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
  } catch {
    display.innerText = "Error";
  }
}

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || "+-*/.%".includes(e.key)) {
    append(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    display.innerText = display.innerText.slice(0, -1) || "0";
  } else if (e.key === "Escape") {
    display.innerText = "0";
  }
});

/* Theme Toggle */
themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  body.classList.toggle("dark");

  themeToggle.innerText = body.classList.contains("dark")
    ? "🌙 Dark Mode"
    : "☀️ Light Mode";
});
