import { fibonacciGenerator } from "../src/index.js";

// приклад 1
const fib = fibonacciGenerator();

console.log(fib.next().value);
console.log(fib.next().value);
console.log(fib.next().value);

// приклад 2
const fib2 = fibonacciGenerator(5, 8);

console.log(fib2.next().value);
console.log(fib2.next().value);