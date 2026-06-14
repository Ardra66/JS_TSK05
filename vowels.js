let text = "JavaScript is awesome";

let vowels = "aeiou";
let count = 0;

text.toLowerCase().split("").forEach(char => {
  if (vowels.includes(char)) {
    count++;
  }
});

console.log(count);