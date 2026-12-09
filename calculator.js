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

// Selles funktsioonis on tahtlik viga.
// Funktsioon peaks arvutama 10% soodustuse,
// kuid praegu arvutab see 50% soodustuse.
// Õpilaste ülesanne on viga testi abil avastada ja parandada.
function getDiscount(price) {
    return price * 0.5;
}

module.exports = {
    add,
    subtract,
    multiply,
    divide,
    isPositive,
    isEven,
    getDiscount
};
