// Run: npm run concepts
const title: string = 'TypeScript';                  // primitives
const year: number = 2026;
const done: boolean = false;
const scores: number[] = [70, 90];                   // array
const point: { x: number; y: number } = { x: 1, y: 2 }; // object

interface Person { name: string; phone?: string }    // interface, optional property
type Id = number | string;                           // type alias, union
enum Role { Intern = 'INTERN', Engineer = 'ENGINEER' }

const formatId = (id: Id): string =>
  typeof id === 'number' ? `#${id}` : id.toUpperCase(); // type narrowing

class Member implements Person {
  constructor(public name: string, private role: Role) {}
  describe(): string { return `${this.name} (${this.role})`; }
}

function first<T>(items: T[]): T | undefined { return items[0]; } // generic

function isPerson(value: unknown): value is Person { // type guard
  return typeof value === 'object' && value !== null && 'name' in value
    && typeof value.name === 'string';
}

console.log(title, year, done, first(scores), point);
console.log(formatId(7), formatId('ab'), new Member('Asha', Role.Intern).describe());
const input: unknown = JSON.parse('{"name":"Ravi"}');
if (isPerson(input)) console.log(input.name, input.phone ?? 'no phone', Role.Engineer);
