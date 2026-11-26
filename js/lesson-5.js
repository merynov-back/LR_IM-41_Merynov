// ЛР №5. Об'єкт. Методи об'єкта. Масив об'єктів. Деструктуризація. Callback. Стрілочні функції. Перебираючі методи масиву
// Меринов Дмитро, ІМ-41, варіант 1

// ================= ПРАКТИЧНЕ ЗАВДАННЯ №1 =================

// ---------- 1. Об'єкт (завдання 1, 9) ----------

/*
  Завдання 1. Створення об'єкта студента
  Створіть об'єкт student, який містить такі властивості: firstName, lastName, age,
  specialty, course. Заповніть властивості відповідними значеннями. Виведіть об'єкт у консоль.
*/
function objectTask1() {
  const student = {
    firstName: "Дмитро",
    lastName: "Меринов",
    age: 20,
    specialty: "Інженерія програмного забезпечення",
    course: 3,
  };
  console.log(student);
}

/*
  Завдання 9. Вкладені об'єкти
  Створіть об'єкт user, який містить інформацію про користувача: ім'я, прізвище, вік
  та вкладений об'єкт address. Об'єкт address повинен містити місто, вулицю, номер будинку
  та поштовий індекс. Виведіть у консоль місто та вулицю проживання користувача.
*/
function objectTask9() {
  const user = {
    firstName: "Олена",
    lastName: "Коваль",
    age: 25,
    address: {
      city: "Київ",
      street: "Політехнічна",
      house: 14,
      zip: "03056",
    },
  };
  console.log(`Місто: ${user.address.city}, вулиця: ${user.address.street}`);
}

// ---------- 2. Методи об'єкта (завдання 1, 8) ----------

/*
  Завдання 1. Отримання ключів об'єкта
  Створіть об'єкт student із властивостями name, age, specialty, course, group.
  Використовуючи метод Object.keys(), отримайте масив назв усіх властивостей об'єкта.
  Виведіть отриманий масив у консоль.
*/
function methodsTask1() {
  const student = {
    name: "Дмитро",
    age: 20,
    specialty: "121",
    course: 3,
    group: "ІМ-41",
  };
  const keys = Object.keys(student);
  console.log(keys);
}

/*
  Завдання 8. Створення копії об'єкта
  Створіть об'єкт product із властивостями name, price, category. Створіть його
  поверхневу копію за допомогою Object.assign(). Змініть значення властивості price
  у копії. Перевірте, чи змінився початковий об'єкт.
*/
function methodsTask8() {
  const product = { name: "Навушники", price: 1200, category: "Аудіо" };
  const copy = Object.assign({}, product);
  copy.price = 999;

  console.log("Оригінал:", product);
  console.log("Копія:", copy);
  console.log(`Ціна в оригіналі змінилась? ${product.price !== 1200}`);
}

// ---------- 3. Масив об'єктів (завдання 1, 7) ----------

/*
  Завдання 1. Створення масиву студентів
  Створіть масив students, який містить три об'єкти студентів. Кожен об'єкт повинен
  мати властивості id, name, age, group. Виведіть увесь масив у консоль.
*/
function arrayTask1() {
  const students = [
    { id: 1, name: "Дмитро", age: 20, group: "ІМ-41" },
    { id: 2, name: "Анна", age: 19, group: "ІМ-41" },
    { id: 3, name: "Максим", age: 21, group: "ІМ-42" },
  ];
  console.log(students);
}

/*
  Завдання 7. Видалення об'єкта за ідентифікатором
  Створіть масив товарів із властивостями id, name, price. За допомогою циклу знайдіть
  індекс товару з указаним id. Видаліть відповідний об'єкт за допомогою методу splice().
  Виведіть оновлений масив.
*/
function arrayTask7() {
  const products = [
    { id: 1, name: "Клавіатура", price: 900 },
    { id: 2, name: "Миша", price: 450 },
    { id: 3, name: "Монітор", price: 5200 },
    { id: 4, name: "Килимок", price: 200 },
  ];
  const idToDelete = 3;

  let index = -1;
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === idToDelete) {
      index = i;
      break;
    }
  }

  if (index !== -1) {
    products.splice(index, 1);
  }
  console.log(`Після видалення товару з id ${idToDelete}:`, products);
}

// ---------- 4. Деструктуризація об'єктів (завдання 1, 5, 10) ----------

/*
  Завдання 1. Базова деструктуризація об'єкта
  Створіть об'єкт student із властивостями name, age, group, course. Використовуючи
  деструктуризацію, створіть окремі змінні для отримання значень цих властивостей.
  Виведіть змінні в консоль.
*/
function destructTask1() {
  const student = { name: "Дмитро", age: 20, group: "ІМ-41", course: 3 };
  const { name, age, group, course } = student;
  console.log(name, age, group, course);
}

/*
  Завдання 5. Отримання решти властивостей об'єкта
  Створіть об'єкт student із властивостями name, age, group, email, phone, course.
  За допомогою деструктуризації отримайте значення name та group, а оператор rest (...)
  використайте для збереження решти властивостей в окремий об'єкт. Виведіть усі результати.
*/
function destructTask5() {
  const student = {
    name: "Анна",
    age: 19,
    group: "ІМ-41",
    email: "anna@gmail.com",
    phone: "+380501112233",
    course: 3,
  };
  const { name, group, ...rest } = student;
  console.log(name);
  console.log(group);
  console.log(rest);
}

/*
  Завдання 10. Опрацювання об'єкта відповіді сервера
  Створіть об'єкт response, який імітує відповідь сервера та містить вкладені дані
  користувача: data.user.name, data.user.email, data.user.address.city, а також
  властивість status. Використовуючи вкладену деструктуризацію та перейменування
  властивостей, отримайте ім'я, електронну пошту, місто та статус відповіді.
*/
function destructTask10() {
  const response = {
    status: 200,
    data: {
      user: {
        name: "Олег",
        email: "oleg@ukr.net",
        address: { city: "Львів" },
      },
    },
  };

  const {
    status: responseStatus,
    data: {
      user: {
        name: userName,
        email: userEmail,
        address: { city: userCity },
      },
    },
  } = response;

  console.log(`Статус: ${responseStatus}`);
  console.log(`Ім'я: ${userName}, email: ${userEmail}, місто: ${userCity}`);
}

// ---------- 5. Callback-функції (завдання 1, 7) ----------

/*
  Завдання 1. Функція як аргумент іншої функції
  Створіть функцію processValue(), яка приймає два параметри: числове значення та функцію
  зворотного виклику. Усередині processValue() передайте отримане число у функцію зворотного
  виклику. Створіть окрему функцію, яка множить число на 2, та передайте її як аргумент.
*/
function processValue(value, callback) {
  return callback(value);
}

function double(number) {
  return number * 2;
}

function callbackTask1() {
  console.log(processValue(7, double));
  console.log(processValue(25, double));
}

/*
  Завдання 7. Відкладене виконання повідомлення
  Створіть функцію showMessage(), яка приймає текст повідомлення та функцію зворотного
  виклику. Використовуючи setTimeout(), організуйте виклик callback через 3 секунди.
  Передайте функцію, яка виводить повідомлення в консоль.
*/
function showMessage(text, callback) {
  setTimeout(function () {
    callback(text);
  }, 3000);
}

function printMessage(text) {
  console.log(`Повідомлення: ${text}`);
}

function callbackTask7() {
  console.log("Чекаємо 3 секунди...");
  showMessage("Минуло 3 секунди", printMessage);
}

// ---------- 6. Стрілочні функції (завдання 1, 10) ----------

/*
  Завдання 1. Перетворення звичайної функції на стрілочну
  Створіть звичайну функцію greeting(), яка приймає ім'я користувача та повертає
  привітання. Перепишіть цю функцію у вигляді стрілочної функції. Порівняйте обидва
  варіанти та перевірте результат.
*/
function greeting(name) {
  return `Привіт, ${name}!`;
}

const greetingArrow = (name) => `Привіт, ${name}!`;

function arrowTask1() {
  console.log(greeting("Дмитро"));
  console.log(greetingArrow("Дмитро"));
  console.log(`Результати однакові: ${greeting("Дмитро") === greetingArrow("Дмитро")}`);
}

/*
  Завдання 10. Стрілочні функції та контекст this
  Створіть об'єкт car із властивістю brand та методом getInfo(), оголошеним за допомогою
  звичайного синтаксису методу об'єкта. Метод повинен повертати значення this.brand.
  Додатково створіть стрілочну функцію showBrand, яка отримує марку автомобіля через
  параметр і повертає повідомлення з нею. Порівняйте результати та з'ясуйте, чому
  стрілочна функція не має власного контексту this.
*/
function arrowTask10() {
  const car = {
    brand: "Toyota",
    getInfo() {
      return this.brand;
    },
    getInfoArrow: () => this.brand,
  };

  const showBrand = (brand) => `Марка автомобіля: ${brand}`;

  console.log(car.getInfo());
  console.log(showBrand(car.brand));
  console.log(car.getInfoArrow());
  // стрілочна функція бере this з зовнішнього оточення, а не з об'єкта car, тому тут undefined
}

// ---------- 7. Стрілочні функції як колбеки (завдання 1, 6, 9) ----------

/*
  Завдання 1. Стрілочна функція як callback
  Створіть функцію processNumber(), яка приймає число та функцію зворотного виклику.
  Викличте processNumber(), передавши стрілочну функцію, яка множить отримане число на 5.
  Виведіть результат у консоль.
*/
const processNumber = (number, callback) => callback(number);

function arrowCbTask1() {
  console.log(processNumber(4, (n) => n * 5));
  console.log(processNumber(11, (n) => n * 5));
}

/*
  Завдання 6. Отримання значення з поля введення
  Створіть HTML-сторінку з текстовим полем input та кнопкою. За допомогою addEventListener()
  додайте обробник події введення тексту (input). Використайте стрілочну функцію як callback,
  щоб отримувати та виводити поточне значення поля введення.
*/
function arrowCbTask6() {
  const input = document.getElementById("liveInput");
  const output = document.getElementById("liveOutput");
  const button = document.getElementById("liveBtn");

  input.addEventListener("input", (e) => {
    output.textContent = e.target.value;
    console.log(`Поточне значення: ${e.target.value}`);
  });

  button.addEventListener("click", () => {
    console.log(`Натиснуто кнопку, в полі: ${input.value}`);
  });
}

/*
  Завдання 9. Використання стрілочної функції з Promise
  Створіть об'єкт Promise, який повертає повідомлення "Дані успішно завантажено".
  За допомогою методу .then() та стрілочної функції отримайте результат виконання Promise
  і виведіть його в консоль. Додайте обробку помилки за допомогою .catch().
*/
function arrowCbTask9() {
  const loadData = new Promise((resolve, reject) => {
    const ok = true;
    setTimeout(() => {
      if (ok) {
        resolve("Дані успішно завантажено");
      } else {
        reject("Помилка завантаження");
      }
    }, 1000);
  });

  loadData
    .then((message) => console.log(message))
    .catch((error) => console.log(error));
}

// ---------- 8. Перебираючі методи масиву (завдання 1, 5, 8) ----------

/*
  Завдання 1. Перебір масиву за допомогою forEach()
  Створіть масив об'єктів students, кожен із яких містить властивості name, age, group.
  Використовуючи метод forEach() та стрілочну функцію, виведіть інформацію про кожного
  студента в консоль.
*/
function iterTask1() {
  const students = [
    { name: "Дмитро", age: 20, group: "ІМ-41" },
    { name: "Анна", age: 19, group: "ІМ-41" },
    { name: "Максим", age: 21, group: "ІМ-42" },
  ];
  students.forEach((s) => console.log(`${s.name}, ${s.age} років, група ${s.group}`));
}

/*
  Завдання 5. Пошук індексу елемента за допомогою findIndex()
  Створіть масив об'єктів товарів із властивостями id, name, price. Використовуючи метод
  findIndex(), знайдіть індекс товару з визначеним ідентифікатором. Виведіть індекс у консоль.
  Якщо товар не знайдено, виведіть повідомлення.
*/
function iterTask5() {
  const products = [
    { id: 10, name: "Ноутбук", price: 32000 },
    { id: 20, name: "Планшет", price: 14000 },
    { id: 30, name: "Телефон", price: 18000 },
  ];

  const findById = (id) => {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      console.log(`Товар з id ${id} не знайдено`);
    } else {
      console.log(`Товар з id ${id} має індекс ${index}`);
    }
  };

  findById(20);
  findById(50);
}

/*
  Завдання 8. Обчислення суми за допомогою reduce()
  Створіть масив об'єктів products, кожен із яких містить властивості name, price, quantity.
  Використовуючи метод reduce(), обчисліть загальну вартість усіх товарів на складі.
  Результат виведіть у консоль.
*/
function iterTask8() {
  const products = [
    { name: "Зошит", price: 35, quantity: 120 },
    { name: "Ручка", price: 15, quantity: 300 },
    { name: "Олівець", price: 10, quantity: 250 },
  ];
  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  console.log(`Загальна вартість товарів на складі: ${total} грн`);
}

// ================= ПРАКТИЧНЕ ЗАВДАННЯ №2 =================

function practice2() {
  // 1. Створити об'єкт book із властивостями title, author, year, price. Вивести значення всіх властивостей у консоль.
  // 2. Додати до об'єкта метод, який формує та повертає інформаційний рядок про книгу.
  const book = {
    title: "Кобзар",
    author: "Тарас Шевченко",
    year: 1840,
    price: 320,
    getInfo() {
      return `"${this.title}", ${this.author}, ${this.year} р., ${this.price} грн`;
    },
  };
  for (const key in book) {
    if (typeof book[key] !== "function") console.log(`${key}: ${book[key]}`);
  }
  console.log(book.getInfo());

  // 3. Створити масив із п'яти об'єктів student, кожен з яких містить ім'я, вік та середній бал.
  const students = [
    { name: "Дмитро", age: 20, avg: 88 },
    { name: "Анна", age: 19, avg: 95 },
    { name: "Максим", age: 21, avg: 74 },
    { name: "Ірина", age: 20, avg: 81 },
    { name: "Олег", age: 22, avg: 67 },
  ];

  // 4. Використати деструктуризацію для отримання імені та середнього бала студента.
  const { name, avg } = students[1];
  console.log(`${name}: ${avg}`);

  // 5. Створити функцію, яка приймає два числа та callback-функцію для виконання арифметичної операції.
  function operate(a, b, callback) {
    return callback(a, b);
  }
  console.log(operate(8, 2, (a, b) => a + b));
  console.log(operate(8, 2, (a, b) => a / b));

  // 6. Переписати звичайну функцію обчислення добутку двох чисел у вигляді стрілочної функції.
  function multiply(a, b) {
    return a * b;
  }
  const multiplyArrow = (a, b) => a * b;
  console.log(multiply(6, 7), multiplyArrow(6, 7));

  // 7. За допомогою forEach() вивести імена всіх студентів із масиву.
  students.forEach((s) => console.log(s.name));

  // 8. За допомогою map() створити новий масив, який містить лише імена студентів.
  const names = students.map((s) => s.name);
  console.log(names);

  // 9. За допомогою filter() відібрати студентів, середній бал яких більший за 80.
  console.log(students.filter((s) => s.avg > 80));

  // 10. За допомогою find() знайти студента за заданим ім'ям.
  console.log(students.find((s) => s.name === "Ірина"));

  // 11. За допомогою some() перевірити, чи є в масиві студент із середнім балом 100.
  console.log(`Є студент зі 100 балами: ${students.some((s) => s.avg === 100)}`);

  // 12. За допомогою every() перевірити, чи всі студенти мають середній бал не нижче 60.
  console.log(`Усі мають не нижче 60: ${students.every((s) => s.avg >= 60)}`);
}
