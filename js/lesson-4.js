// ЛР №4. Основи JavaScript у HTML-документі. Шаблонні рядки. Керування порядком обчислень. Масиви. Методи масивів. Функції
// Меринов Дмитро, ІМ-41, варіант 1

/*
  ЗАВДАННЯ 1
  Збережіть введене значення (використати метод prompt()) у змінну value.
  Вивести це значення у Console, використовуючи шаблонний рядок.
  Перевірити: введене значення від'ємне? Додатнє? Дорівнює нулю?
  Відповідь вивести за допомогою alert().
  Наприклад: при введенні 80 виведе «Число додатнє»
*/
function task1() {
  const value = prompt("Введіть число:");
  console.log(`Введене значення: ${value}`);

  if (value === null) {
    alert("Скасовано");
    return;
  }
  if (value.trim() === "" || isNaN(Number(value))) {
    alert("Це не число");
    return;
  }

  const num = Number(value);
  if (num > 0) {
    alert("Число додатнє");
  } else if (num < 0) {
    alert("Число від'ємне");
  } else {
    alert("Число дорівнює нулю");
  }
}

/*
  ЗАВДАННЯ 2
  Змінна number може набувати 4 значення: '1', '2', '3' або '4'
  (запитуй це значення у користувача через prompt).
  Якщо вона має значення '1', то у змінну result запишіть 'зима',
  якщо має значення '2' - 'весна' і так далі.
  Розв'яжіть завдання через switch-case.
  Не забудьте про дефолтне значення, на випадок, якщо користувач введе в prompt щось інше.
  Значення змінної result виведіть в консоль.
*/
function task2() {
  const number = prompt("Введіть номер пори року (1-4):");
  let result;

  switch (number) {
    case "1":
      result = "зима";
      break;
    case "2":
      result = "весна";
      break;
    case "3":
      result = "літо";
      break;
    case "4":
      result = "осінь";
      break;
    default:
      result = "такої пори року немає";
  }

  console.log(`number = ${number}, result = ${result}`);
}

/*
  ЗАВДАННЯ 3
  Є Admin та User, з відповідними паролями. (Об'явити, проініціалізувати)
  Написати програмний код, який запитуватиме у користувача логін (використати prompt)
  і виводить результат в консоль браузера, використовуючи шаблонний рядок.
  Після цього додайте перевірку введеного користувачем значення:
  - якщо відвідувач вводить "Admin", то prompt запитує пароль.
    У випадку вдалої ідентифікації в alert вивести «Hello, Admin»;
  - якщо нічого не ввели або натиснули Cancel, то вивести в alert рядок "Cancelled";
  - в іншому випадку вивести в alert рядок "I don't know you"
  Теж саме виконати з User
*/
function task3() {
  const adminLogin = "Admin";
  const adminPassword = "admin123";
  const userLogin = "User";
  const userPassword = "user123";

  const login = prompt("Введіть логін:");
  console.log(`Введений логін: ${login}`);

  if (login === null || login === "") {
    alert("Cancelled");
    return;
  }

  if (login === adminLogin || login === userLogin) {
    const password = prompt("Введіть пароль:");
    console.log(`Введений пароль: ${password}`);

    if (password === null || password === "") {
      alert("Cancelled");
    } else if (login === adminLogin && password === adminPassword) {
      alert("Hello, Admin");
    } else if (login === userLogin && password === userPassword) {
      alert("Hello, User");
    } else {
      alert("Wrong password");
    }
  } else {
    alert("I don't know you");
  }
}

/*
  ЗАВДАННЯ 4
  Станція з продажу ремонтних дроїдів.
  Оголоси функцію makeTransaction, яка очікує два параметри:
  quantity - кількість замовлених дроїдів, pricePerDroid - вартість одного дроїда.
  Функція повертає рядок "You ordered <quantity> droids worth <totalPrice> credits!"
*/
function makeTransaction(quantity, pricePerDroid) {
  const totalPrice = quantity * pricePerDroid;
  return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

function task4() {
  console.log(makeTransaction(5, 3000));
  console.log(makeTransaction(3, 1000));
  console.log(makeTransaction(10, 500));
}

/*
  ЗАВДАННЯ 5
  Функція checkForSpam(message) приймає рядок (параметр message), перевіряє його
  на вміст заборонених слів spam і sale, і повертає результат перевірки.
  Слова в рядку можуть бути в довільному регістрі, наприклад SPAM або sAlE.
  - якщо знайдено заборонене слово, функція повертає true
  - якщо заборонених слів немає, функція повертає false
*/
function checkForSpam(message) {
  const text = message.toLowerCase();
  return text.includes("spam") || text.includes("sale");
}

function task5() {
  console.log(checkForSpam("Latest technology news"));
  console.log(checkForSpam("JavaScript weekly newsletter"));
  console.log(checkForSpam("Get best sale offers now!"));
  console.log(checkForSpam("Amazing SalE, only tonight!"));
  console.log(checkForSpam("Trust me, this is not a spam message"));
  console.log(checkForSpam("[SPAM] How to earn fast money?"));
}

/*
  ЗАВДАННЯ 6
  Напиши функцію filterArray(numbers, value), яка приймає масив чисел (numbers)
  та значення (value). Функція повертає новий масив лише тих чисел з numbers,
  які більші за value.
  Усередині функції: створи порожній масив, використай цикл для ітерації,
  умовний оператор if для перевірки і додавання до масиву.
*/
function filterArray(numbers, value) {
  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > value) {
      result.push(numbers[i]);
    }
  }
  return result;
}

function task6() {
  console.log(filterArray([1, 2, 3, 4, 5], 3));
  console.log(filterArray([12, 24, 8, 41, 76], 38));
  console.log(filterArray([12, 24, 8, 41, 76], 20));
  console.log(filterArray([1, 2, 3], 10));
}

/*
  ЗАВДАННЯ 7 (варіант 1)
  1. Створити одновимірний масив, кількість елементів якого задана користувачем.
     Знайти максимальний серед парних елементів та мінімальний серед елементів з парними індексами.
     В масиві поміняти місцями знайдені максимальний та мінімальний елементи,
     надрукувати вхідний та вихідний масиви. Застосувати функції
  2. Виконати сортування вихідного масиву за зростанням методом вставки. Застосувати функції
*/
function createArray(size) {
  const arr = [];
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 100) - 20);
  }
  return arr;
}

function maxEvenIndex(arr) {
  let index = -1;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0 && (index === -1 || arr[i] > arr[index])) {
      index = i;
    }
  }
  return index;
}

function minOnEvenPositions(arr) {
  let index = 0;
  for (let i = 0; i < arr.length; i += 2) {
    if (arr[i] < arr[index]) {
      index = i;
    }
  }
  return index;
}

function swap(arr, i, j) {
  const copy = [...arr];
  const temp = copy[i];
  copy[i] = copy[j];
  copy[j] = temp;
  return copy;
}

function insertionSort(arr) {
  const a = [...arr];
  for (let i = 1; i < a.length; i++) {
    const current = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > current) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = current;
  }
  return a;
}

function task7() {
  const size = Number(prompt("Кількість елементів масиву:", "10"));
  if (!Number.isInteger(size) || size <= 0) {
    alert("Потрібно ввести ціле додатнє число");
    return;
  }

  const input = createArray(size);
  console.log(`Вхідний масив: [${input.join(", ")}]`);

  const maxIdx = maxEvenIndex(input);
  const minIdx = minOnEvenPositions(input);

  if (maxIdx === -1) {
    console.log("Парних елементів немає, міняти нічого");
    return;
  }

  console.log(`Максимальний парний елемент: ${input[maxIdx]} (індекс ${maxIdx})`);
  console.log(`Мінімальний серед парних індексів: ${input[minIdx]} (індекс ${minIdx})`);

  const output = swap(input, maxIdx, minIdx);
  console.log(`Вихідний масив: [${output.join(", ")}]`);
  console.log(`Відсортований вставкою: [${insertionSort(output).join(", ")}]`);
}

/*
  ЗАВДАННЯ 8
  Є двовимірний масив додатніх і від'ємних чисел (об'явити, проініціалізувати
  генератором випадкових чисел). Вивести у Console браузера.
  Створити два масива: масив додатніх чисел і масив від'ємних чисел.
  Третій елемент у додатньому масиві заміни на від'ємне значення,
  яке буде введено за допомогою prompt. Вивести у Console браузера.
*/
function task8() {
  const matrix = [];
  for (let i = 0; i < 4; i++) {
    const row = [];
    for (let j = 0; j < 5; j++) {
      row.push(Math.floor(Math.random() * 41) - 20);
    }
    matrix.push(row);
  }
  console.table(matrix);

  const positive = [];
  const negative = [];
  for (const row of matrix) {
    for (const item of row) {
      if (item > 0) positive.push(item);
      if (item < 0) negative.push(item);
    }
  }
  console.log("Додатні:", positive);
  console.log("Від'ємні:", negative);

  const newValue = Number(prompt("Введіть від'ємне число:", "-5"));
  if (newValue >= 0 || isNaN(newValue)) {
    console.log("Число не від'ємне, заміну не виконано");
    return;
  }
  if (positive.length < 3) {
    console.log("У масиві менше трьох додатніх чисел");
    return;
  }
  positive[2] = newValue;
  console.log("Додатні після заміни:", positive);
}

/*
  ЗАВДАННЯ 9 (варіант 1)
  Валідація HTML-форми реєстрації користувача.
  Реалізовано на сторінці task9.html (файл js/task9.js)
*/
