// Variant 1
// Pressing the "SHOW ME" button prints the value of the input to the console.
const showInput = document.getElementById("showInput");
document.getElementById("showBtn").addEventListener("click", () => {
  console.log(showInput.value);
});

// Variant 3
// The "Приховати" button hides the text with asterisks and renames itself to "Розкрити".
// The second click shows the text again and returns the old name.
const secretInput = document.getElementById("secretInput");
const hideBtn = document.getElementById("hideBtn");
let savedText = "";
let hidden = false;

hideBtn.addEventListener("click", () => {
  if (!hidden) {
    savedText = secretInput.value;
    secretInput.value = "*".repeat(savedText.length);
    secretInput.readOnly = true;
    hideBtn.textContent = "Розкрити";
  } else {
    secretInput.value = savedText;
    secretInput.readOnly = false;
    hideBtn.textContent = "Приховати";
  }
  hidden = !hidden;
});

// Variant 5
// Click listener on window, checks if the user clicked inside div#place.
const place = document.getElementById("place");
window.addEventListener("click", (e) => {
  console.log(place.contains(e.target));
});

// Variant 7
// Count li.item in ul#categories, then print the title and number of items for each category.
function countCategories() {
  const items = document.querySelectorAll("#categories > .item");
  console.log(`Number of categories: ${items.length}`);

  items.forEach((item) => {
    const title = item.firstElementChild.textContent;
    const count = item.lastElementChild.children.length;
    console.log(`Category: ${title}`);
    console.log(`Elements: ${count}`);
  });
}

document.getElementById("countBtn").addEventListener("click", countCategories);
countCategories();

// Variant 8
// Login form: submit without reload, check fields in JS, print an object and reset the form.
const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const { email, password } = e.target.elements;

  if (email.value.trim() === "" || password.value.trim() === "") {
    alert("All form fields must be filled in");
    return;
  }

  const data = {
    email: email.value.trim(),
    password: password.value.trim(),
  };
  console.log(data);
  e.target.reset();
});

// Variant 9
// Random background color for body and its value in span.color.
function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const colorSpan = document.querySelector(".color");
document.querySelector(".change-color").addEventListener("click", () => {
  const color = getRandomHexColor();
  document.body.style.backgroundColor = color;
  colorSpan.textContent = color;
});

// Variant 10
// Create a collection of boxes from the input value (1-100) and destroy it.
const amountInput = document.querySelector("#controls input");
const boxes = document.getElementById("boxes");

function createBoxes(amount) {
  let markup = "";
  for (let i = 0; i < amount; i++) {
    const size = 30 + i * 10;
    markup += `<div style="width: ${size}px; height: ${size}px; background-color: ${getRandomHexColor()}"></div>`;
  }
  boxes.innerHTML = markup;
}

function destroyBoxes() {
  boxes.innerHTML = "";
}

document.querySelector("[data-create]").addEventListener("click", () => {
  const amount = Number(amountInput.value);
  if (amount >= 1 && amount <= 100) {
    createBoxes(amount);
    amountInput.value = "";
  }
});

document.querySelector("[data-destroy]").addEventListener("click", destroyBoxes);
