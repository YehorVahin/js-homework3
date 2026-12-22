/*
 * Завдання 1. Створити userObj з полями firstName, lastName та age.
 * Перевірка: console.log(userObj)
 */

const userObj = {
  firstName: "John",
  lastName: "Smith",
  age: 30,
};

console.log("userObj:", userObj);

/*
 * Завдання 2. Додати userObj.fullName(), що повертає ім'я та прізвище через пробіл.
 * Очікувано: userObj.fullName() === 'John Smith'
 */

userObj.fullName = function () {
  return `${this.firstName} ${this.lastName}`;
};

console.log("userObj.fullName():", userObj.fullName()); // John Smith

/*
 * Завдання 3. defUpperStr(str) повертає рядок у верхньому регістрі.
 * Без аргументу повертається 'DEFAULT TEXT'. Не використовувати if.
 */

function defUpperStr(str) {
  return (str ?? "default text").toUpperCase();
}

console.log("defUpperStr('My text'):", defUpperStr("My text")); // MY TEXT
console.log("defUpperStr():", defUpperStr()); // DEFAULT TEXT

/*
 * Завдання 4. evenFn(n) повертає парні числа 1..n через for.
 * Для від'ємного або нечислового n повертається [].
 * Очікувано: evenFn(10) → [2, 4, 6, 8, 10]
 */

function evenFn(n) {
  const result = [];

  // Number.isFinite відхиляє рядки, NaN та Infinity
  if (!Number.isFinite(n) || n < 0) {
    return result;
  }

  for (let i = 2; i <= n; i += 2) {
    result.push(i);
  }

  return result;
}

console.log("evenFn(10):", evenFn(10)); // [2, 4, 6, 8, 10]
console.log("evenFn(15):", evenFn(15)); // [2, 4, 6, 8, 10, 12, 14]
console.log("evenFn(-5):", evenFn(-5)); // []

/*
 * Завдання 5. weekFn(n) використовує switch для числових цілих днів 1..7.
 * Для дробу, рядка або числа поза межами повертається null.
 */

function weekFn(n) {
  // switch порівнює строго (===), тому рядок '2' та дріб потрапляють у default
  switch (n) {
    case 1:
      return "Понеділок";
    case 2:
      return "Вівторок";
    case 3:
      return "Середа";
    case 4:
      return "Четвер";
    case 5:
      return "П'ятниця";
    case 6:
      return "Субота";
    case 7:
      return "Неділя";
    default:
      return null;
  }
}

console.log("weekFn(2):", weekFn(2)); // Вівторок
console.log("weekFn('2'):", weekFn("2")); // null
console.log("weekFn(1.5):", weekFn(1.5)); // null
console.log("weekFn(9):", weekFn(9)); // null

/*
 * Завдання 6. ageClassification(n) використовує читабельний if/else.
 * < 0 → null; 0..24 → 'Дитинство'; >24..44 → 'Молодість';
 * >44..65 → 'Зрілість'; >65..75 → 'Старість'; >75..90 → 'Довголіття';
 * >90..122 → 'Рекорд'; >122 → null.
 * Вкладені тернарні вирази не є вимогою.
 */

function ageClassification(n) {
  if (!Number.isFinite(n) || n < 0 || n > 122) {
    return null;
  } else if (n <= 24) {
    return "Дитинство";
  } else if (n <= 44) {
    return "Молодість";
  } else if (n <= 65) {
    return "Зрілість";
  } else if (n <= 75) {
    return "Старість";
  } else if (n <= 90) {
    return "Довголіття";
  } else {
    return "Рекорд";
  }
}

/*
 * Контрольні приклади. Кожна перевірка має надрукувати true:
 * ageClassification(0) === 'Дитинство'
 * ageClassification(24) === 'Дитинство'
 * ageClassification(24.01) === 'Молодість'
 * ageClassification(122) === 'Рекорд'
 * ageClassification(122.01) === null
 */

console.log("ageClassification(0):", ageClassification(0) === "Дитинство"); // true
console.log("ageClassification(24):", ageClassification(24) === "Дитинство"); // true
console.log(
  "ageClassification(24.01):",
  ageClassification(24.01) === "Молодість",
); // true
console.log("ageClassification(122):", ageClassification(122) === "Рекорд"); // true
console.log("ageClassification(122.01):", ageClassification(122.01) === null); // true

/*
 * Завдання 7. oddFn(n) повертає непарні числа 1..n через while.
 * Для від'ємного або нечислового n повертається [].
 */

function oddFn(n) {
  const result = [];

  if (!Number.isFinite(n) || n < 0) {
    return result;
  }

  let i = 1;

  while (i <= n) {
    result.push(i);
    i += 2;
  }

  return result;
}

console.log("oddFn(10):", oddFn(10)); // [1, 3, 5, 7, 9]
console.log("oddFn(15):", oddFn(15)); // [1, 3, 5, 7, 9, 11, 13, 15]
console.log("oddFn(-5):", oddFn(-5)); // []

/*
 * Завдання 8. mainFunc(a, b, cb) перевіряє тип cb; якщо це не функція,
 * повертає false, інакше повертає cb(a, b). Додати cbRandom, cbPow, cbAdd.
 * Приклади: mainFunc(2, 5, cbPow) → 32; mainFunc(2, 5, cbAdd) → 7.
 */

function mainFunc(a, b, cb) {
  if (typeof cb !== "function") {
    return false;
  }

  return cb(a, b);
}

// Випадкове ціле число від min до max включно
function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cbPow(num, pow) {
  return num ** pow;
}

function cbAdd(a, b) {
  return a + b;
}

console.log("mainFunc(2, 5, cbRandom):", mainFunc(2, 5, cbRandom)); // ціле число від 2 до 5
console.log("mainFunc(2, 5, cbPow):", mainFunc(2, 5, cbPow)); // 32
console.log("mainFunc(2, 5, cbAdd):", mainFunc(2, 5, cbAdd)); // 7
console.log(
  "mainFunc(2, 5, 'not a function'):",
  mainFunc(2, 5, "not a function"),
); // false
