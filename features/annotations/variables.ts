let apples = 5; //inferred. Works when declaration `let apples` and initialization `= 5;` are on the same line
let speed: string = "fast"; //annotated (annotations are use
let hasName: boolean = true;

let nothingMuch: null = null;
let nothing: undefined = undefined;

// built in objects
let now: Date = new Date();

// Array
let colors: string[] = ["red", "green", "blue"];
let myNumbers: number[] = [1, 2, 3];
let truths: boolean[] = [true, true, false];

//Classes
class Car {}
let car: Car = new Car();

// Object Literal
let point: { x: number; y: number } = {
  x: 10,
  y: 20,
};

// Function
const logNumber: (i: number) => void = (i: number) => {
  console.log(i);
};

// When to use annotations
// 1) Function that returns the `any` type
const badjson = '{"x":10,  "y":20"}';
const badcoordinates = JSON.parse(badjson);
console.log(badcoordinates); // {x:10, y:20};

badcoordinates.aksdjfkj; // notice that there is no error about aksdjgkj not being a propery.
// typescript doesn't know what type will come out from JSON.parse() because it could be different depending ion what is in the argument. So it uses type 'any'.
// Variables with type 'any' should be avoided at all costs

//fixed
const json = '{"x":10,  "y":20"}';
const coordinates: { x: number; y: number } = JSON.parse(json);
console.log(coordinates); // {x:10, y:20};

coordinates.aksdjfkj;

// 2) when we declare a var on one line and initialize it later
let words = ["red", "green", "blue"];
let foundWord: boolean; // annotate here or just initialize here `let foundWord = false;`

for (let i = 0; i < words.length; i++) {
  if (words[i] === "green") {
    foundWord = true;
  }
}

// 3) using a var whose type can't be correctly inferrred
// sort of bad example but it gets the point across
let numbers = [-10, -1, 12];
let numberAboveZero: boolean | number = false; // allow boolean or number

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 0) {
    numberAboveZero = numbers[i];
  }
}
