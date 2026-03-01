const num = 266219;

const numStr = num.toString();
let product = 1;

for (let i = 0; i < numStr.length; i++) {
    digit = parseInt(numStr[i]);
    product *= digit;
}

console.log(`Произведение числа 266219 = ${product}`)

let result = product ** 3;
console.log(`Число ${product} в степени 3 = ${result}`)

let resultStr = result.toString().slice(0, 2)
console.log(`Первые 2 цифры ${resultStr}`)