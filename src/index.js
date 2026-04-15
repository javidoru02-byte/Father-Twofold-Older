/**
 * Обчислює різницю років до мотенту, коли батько вдвічі старший за сина.
 * @param {number} fatherAge - Вік батька
 * @param {number} sonAge - Вік сина
 * @returns {number} Кількість років (позитивне - майбутнє, негативне - минуле, 0 - зараз або помилка)
 */

function fatherOlder(fatherAge, sonAge) {
  if (fatherAge < 0 || sonAge < 0 || fatherAge < sonAge + 15) {
    return NaN;
  }
  let answer = fatherAge - 2 * sonAge;

  return answer;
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

const FATHERAGE = 50;
const SONAGE = 20;

const YEARS = fatherOlder(FATHERAGE, SONAGE);

if (isNaN(YEARS)) {
  console.log("Введені неправильні дані");
} else if (YEARS > 0) {
  console.log(
    `Батько буде вдвічі старшим за сина через ${Math.abs(YEARS)} ${getYearWord(YEARS)}`,
  );
} else if (YEARS < 0) {
  console.log(
    `Батько був вдвічі старшим за сина ${YEARS} ${getYearWord(YEARS)} тому`,
  );
} else {
  console.log("Батько вже вдвічі старший за сина");
}
