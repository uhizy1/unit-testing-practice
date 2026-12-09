// Valmis JavaScripti funktsioonid ühiktestimise harjutamiseks.
// Õpilaste ülesanne: kirjutada nende funktsioonide kontrollimiseks Jest'i testid.

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function isPositive(number) {
    return number > 0;
}

function isEven(number) {
    return number % 2 === 0;
}

// Viga parandatud: 10% soodustus tähendab, et klient maksab 90% hinnast.
function getDiscount(price) {
    return price * 0.9;
}

module.exports = {
    add,
    subtract,
    multiply,
    divide,
    isPositive,
    isEven,
    getDiscount
}
