let states = ["Uttar Pradesh", "Andhra Pradesh", "Odisha", "Kerala", "Assam", "Maharashtra", "Bihar"];

let filteredStates = states.filter(state => !/^[aeiou]/i.test(state));

console.log(filteredStates);

