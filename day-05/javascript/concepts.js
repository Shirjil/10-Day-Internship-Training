// Run: npm run concepts
import { average } from './utils.js';

const people = [{ name: 'Asha', age: 24 }, { name: 'Ravi', age: 31 }]; // const: cannot be reassigned
let count = 0;                                                         // let: can be
count += 1;
console.log(typeof count, typeof 'hi', typeof true, typeof undefined, typeof {});

function square(n) { return n * n; }         // function declaration
const double = (n) => n * 2;                 // arrow function
const [first, ...others] = people;           // destructuring and rest
const { name, age } = first;
const older = { ...first, age: age + 1 };    // spread copies the object
console.log(`${name} is ${age}, next year ${older.age}; others: ${others.length}`);
console.log(square(4), double(4), average(...people.map((p) => p.age)));

console.log(people.map((p) => p.name));
console.log(people.filter((p) => p.age > 25));
console.log(people.reduce((sum, p) => sum + p.age, 0));
console.log(people.find((p) => p.name === 'Ravi'));
console.log(people.some((p) => p.age > 30), people.every((p) => p.age > 30));
console.log([...people].sort((a, b) => b.age - a.age)); // copy first: sort changes the array

// Closure: the inner function remembers 'total' after makeCounter returns
function makeCounter() {
  let total = 0;
  return () => ++total;
}
const next = makeCounter();
console.log(next(), next());

// Hoisting and block scope
console.log(hoisted());                      // declarations can be used early
function hoisted() { return 'hoisted'; }
try { console.log(later); } catch (error) { console.log(error.name); } // temporal dead zone
const later = 1;

// Callback, promise, async/await
[1, 2].forEach((n) => console.log('callback', n));
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
async function load() {
  try {
    const results = await Promise.all([wait(10, 'a'), wait(5, 'b')]);
    console.log(results);
    await Promise.reject(new Error('demo failure'));
  } catch (error) {
    console.log('Caught:', error.message);
  }
}

// Event loop order: synchronous code, then promise jobs, then timers
setTimeout(() => console.log('3 timer'), 0);
Promise.resolve().then(() => console.log('2 promise'));
console.log('1 synchronous');
await load();
