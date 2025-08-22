let text = "JavaScript is a powerful programming language";

let vowels = text.match(/[aeiou]/gi).length;
let consonants = text.match(/[bcdfghjklmnpqrstvwxyz]/gi).length;

console.log("Vowels:", vowels);       
console.log("Consonants:", consonants);
