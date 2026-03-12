const numbers = [1, 2, 3, 4, 5];

const mixed = [1, 'two', 3, 'four', 5];


const arr = new Array(5);

console.log(numbers);
console.log(mixed);
console.log(arr);

arr.fill(1,2,5);

console.log(typeof numbers);

//Array.isArray()

let isNumbersArray = Array.isArray(numbers);

console.log(isNumbersArray);

console.log(arr.length);

numbers.length = 7;

//Array.from
console.log(Array.from("hello"));

let set = new Set([1, 2, 2, 3, 4, 5]);
console.log(typeof set);
console.log(Array.from(set));

//Array.of
let arrayof = Array.of(5);
console.log(arrayof[1]);


