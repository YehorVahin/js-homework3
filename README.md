# Домашнє завдання 15. Функції в JavaScript

## Мета

Закріпити роботу з об'єктами та методами, значеннями за замовчуванням, циклами `for` і `while`, конструкціями `switch` та `if/else`, а також передаванням функцій як callback.

## Технології

- JavaScript (ES2020+)
- Node.js 14 або новіша версія

## Запуск

```bash
node main.js
```

## Очікувані результати

| Виклик | Результат |
| --- | --- |
| `userObj.fullName()` | `'John Smith'` |
| `defUpperStr('My text')` | `'MY TEXT'` |
| `defUpperStr()` | `'DEFAULT TEXT'` |
| `evenFn(10)` | `[2, 4, 6, 8, 10]` |
| `evenFn(15)` | `[2, 4, 6, 8, 10, 12, 14]` |
| `evenFn(-5)` | `[]` |
| `oddFn(10)` | `[1, 3, 5, 7, 9]` |
| `oddFn(15)` | `[1, 3, 5, 7, 9, 11, 13, 15]` |
| `oddFn(-5)` | `[]` |
| `weekFn(2)` | `'Вівторок'` |
| `weekFn('2')` | `null` |
| `weekFn(1.5)` | `null` |
| `weekFn(9)` | `null` |
| `ageClassification(0)` | `'Дитинство'` |
| `ageClassification(24)` | `'Дитинство'` |
| `ageClassification(24.01)` | `'Молодість'` |
| `ageClassification(122)` | `'Рекорд'` |
| `ageClassification(122.01)` | `null` |
| `mainFunc(2, 5, cbRandom)` | випадкове ціле число від 2 до 5 включно |
| `mainFunc(2, 5, cbPow)` | `32` |
| `mainFunc(2, 5, cbAdd)` | `7` |
| `mainFunc(2, 5, 'not a function')` | `false` |

У консолі перевірки `ageClassification` друкують `true`, бо порівнюють результат функції з очікуваним значенням.
