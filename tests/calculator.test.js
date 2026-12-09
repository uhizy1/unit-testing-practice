const {
  add,
  subtract,
  multiply,
  divide,
  isPositive,
  isEven,
  getDiscount
} = require('../calculator');

test('Liitmine: 2 + 3 = 5', () => {
  expect(add(2, 3)).toBe(5);
});

test('Lahutamine: 5 - 2 = 3', () => {
  expect(subtract(5, 2)).toBe(3);
});

test('Korrutamine: 4 * 3 = 12', () => {
  expect(multiply(4, 3)).toBe(12);
});

test('Jagamine: 10 / 2 = 5', () => {
  expect(divide(10, 2)).toBe(5);
});

test('5 on positiivne arv', () => {
  expect(isPositive(5)).toBe(true);
});

test('-5 ei ole positiivne arv', () => {
  expect(isPositive(-5)).toBe(false);
});

test('4 on paarisarv', () => {
  expect(isEven(4)).toBe(true);
});

test('5 ei ole paarisarv', () => {
  expect(isEven(5)).toBe(false);
});

test('100 eurost 10% allahindlusega jääb 90 eurot', () => {
  expect(getDiscount(100)).toBe(90);
})