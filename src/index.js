/**
 * Обчислює різницю років до мотенту, коли батько вдвічі старший за сина.
 * @param {number} fatherAge - Вік батька
 * @param {number} sonAge - Вік сина
 * @returns {number} Кількість років (позитивне - майбутнє, негативне - минуле, 0 - зараз або помилка)
 */

function fatherOlder(fatherAge, sonAge) {
  if (fatherAge < 0 || sonAge < 0) {
    return 0;
  }
  return 2 * sonAge - fatherAge;
}

/**
 * Обчислює яку форму слова рік треба використати.
 * @param {number} n - кількість років
 * @returns {string} правильна форма слова
 */

function getYearWord(n) {
  const ending = Math.abs(n);
  if (ending % 10 === 1 && ending % 100 !== 11) {
    return "рік";
  } else if (
    [2, 3, 4].includes(ending % 10) &&
    ![12, 13, 14].includes(ending % 100)
  ) {
    return "роки";
  } else {
    return "років";
  }
}

const FATHERAGE = Number(prompt("Введіть вік батька: "));
const SONAGE = Number(prompt("Введіть вік сина: "));

let years = fatherOlder(FATHERAGE, SONAGE);

if (FATHERAGE >= SONAGE + 15) {
  if (years > 0) {
    console.log(
      `Батько був вдвічі старшим за сина ${years}  ${getYearWord(years)} тому`,
    );
  } else if (years < 0) {
    console.log(
      `Батько буде вдвічі старшим за сина через ${Math.abs(years)} ${getYearWord(years)}`,
    );
  } else {
    console.log("Батько уже вдвічі старший за сина");
  }
} else {
  console.log("Введені не правильні дані");
}
