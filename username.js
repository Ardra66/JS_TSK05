let firstName = "Michael";
let lastName = "Jordan";

let firstPart = firstName.slice(0, 3);
console.log(firstPart); 

let secondPart = lastName.slice(0, 3);
console.log(secondPart);

// Convert to lowercase
let firstLower = firstPart.toLowerCase();
let secondLower = secondPart.toLowerCase();

console.log(firstLower);  
console.log(secondLower); 

let totalLength = firstName.length + lastName.length;
console.log(totalLength); 

let username = firstLower + secondLower + totalLength;

console.log(username);