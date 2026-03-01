// 1
const num = 266219;

const numStr = num.toString();
let product = 1;

// 2
for (let i = 0; i < numStr.length; i++) {
    digit = parseInt(numStr[i]);
    product *= digit;
}

console.log(`Произведение числа 266219 = ${product}`)

// 3
let result = product ** 3;
console.log(`Число ${product} в степени 3 = ${result}`)

// 4
let resultStr = result.toString().slice(0, 2)
console.log(`Первые 2 цифры ${resultStr}`)