
let productName = "Laptop";
let productId = 7;

let code =
  productName.slice(0, 3).toUpperCase() +
  "-" +
  productId.toString().padStart(3, "0");

console.log(code);