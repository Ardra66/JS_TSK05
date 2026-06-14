let str = "order123Amount456"

let digits = Number(str.replace(/\D/g, ""));

console.log(digits);