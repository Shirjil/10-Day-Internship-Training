// A module: named exports that other files can import
export const average = (...numbers) =>                       // rest parameter
  numbers.length ? numbers.reduce((a, b) => a + b, 0) / numbers.length : 0;
