/*
  ЛР №4, ЗАВДАННЯ 9, варіант 1
  Валідація HTML-форми реєстрації користувача.
  Забезпечити перевірку елементів HTML-форми таких видів: ціле число, дійсне число,
  дата у форматі DD.MM.YYYY, однаковість даних у полях введення паролю
  (основне та перевірочне). Крім того, забезпечити перевірку введення
  обов'язкових полів, помічених (*).
*/

const form = document.getElementById("regForm");
const result = document.getElementById("result");

function isInteger(value) {
  return /^-?\d+$/.test(value);
}

function isFloat(value) {
  return /^-?\d+([.,]\d+)?$/.test(value);
}

function isDate(value) {
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(value)) return false;

  const [day, month, year] = value.split(".").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function showError(id, text) {
  document.querySelector(`.error[data-for="${id}"]`).textContent = text;
  document.getElementById(id).classList.toggle("invalid", text !== "");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const login = document.getElementById("login").value.trim();
  const age = document.getElementById("age").value.trim();
  const height = document.getElementById("height").value.trim();
  const birth = document.getElementById("birth").value.trim();
  const pass = document.getElementById("pass").value;
  const pass2 = document.getElementById("pass2").value;

  let ok = true;

  if (login === "") {
    showError("login", "Обов'язкове поле");
    ok = false;
  } else {
    showError("login", "");
  }

  if (age === "") {
    showError("age", "Обов'язкове поле");
    ok = false;
  } else if (!isInteger(age)) {
    showError("age", "Потрібно ціле число");
    ok = false;
  } else if (Number(age) < 1 || Number(age) > 120) {
    showError("age", "Вік має бути від 1 до 120");
    ok = false;
  } else {
    showError("age", "");
  }

  if (height !== "" && !isFloat(height)) {
    showError("height", "Потрібно дійсне число, наприклад 1.75");
    ok = false;
  } else {
    showError("height", "");
  }

  if (birth === "") {
    showError("birth", "Обов'язкове поле");
    ok = false;
  } else if (!isDate(birth)) {
    showError("birth", "Дата має бути у форматі DD.MM.YYYY");
    ok = false;
  } else {
    showError("birth", "");
  }

  if (pass === "") {
    showError("pass", "Обов'язкове поле");
    ok = false;
  } else {
    showError("pass", "");
  }

  if (pass2 === "") {
    showError("pass2", "Обов'язкове поле");
    ok = false;
  } else if (pass !== pass2) {
    showError("pass2", "Паролі не співпадають");
    ok = false;
  } else {
    showError("pass2", "");
  }

  if (ok) {
    result.textContent = `Користувача ${login} зареєстровано`;
    console.log({ login, age: Number(age), height, birth });
    form.reset();
  } else {
    result.textContent = "";
  }
});
