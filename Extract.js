let price ="$123.456"
let numberPrice = Number(price.replace("$", ""));

console.log(numberPrice.toFixed(2))