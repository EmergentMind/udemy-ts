//
// Generics in Classes
//

class ArrayOfNumbers {
  constructor(public collection: number[]) {}

  get(index: number): number {
    return this.collection[index];
  }
}

class ArrayOfStrings {
  constructor(public collection: string[]) {}

  get(index: number): string {
    return this.collection[index];
  }
}

//doing the same thing as both of the above classes with a single class using generics
class ArrayOfAnything<T> {
  constructor(public collection: T[]) {}

  get(index: number): T {
    return this.collection[index];
  }
}

//example usages
const arrayWithTypeDeclared = new ArrayOfAnything<string>(["a", "b", "c"]);
// example of the same thing without usiung type annotation
// the type used will be determined by typescript's type inference
// i.e. <string> doesn't need to be used
const arr = new ArrayOfAnything(["a", "b", "c"]);
// HOWEVER, stating the type annotation is preferred because it prevents errors by ensuring you pass
// in a consistent data passed into the function
// consider the following, which would fail because one of the array values is not a string
new ArrayOfAnything([1, "b", "c"]);

//
// Generics in functions
//
function printStrings(arr: string[]): void {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}

function printNumbers(arr: number[]): void {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}

//this does the same as both above functions by using generic types
function printAnything<T>(arr: T[]): void {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}

//example usage
printAnything<string>(["a", "b", "c"]);
//functions also make use of type inference, without annotating the type, so the following is the same as the above
printAnything(["a", "b", "c"]);
// HOWEVER, stating the type annotation is preferred because it prevents errors by ensuring you pass
// in a consistent data passed into the function
// consider the following, which would fail because one of the array values is not a string
printAnything([1, "b", "c"]);

//
// Generic Constraints
//
class Car {
  print() {
    console.log("I am a car");
  }
}
class House {
  print() {
    console.log("I am a house");
  }
}

// function without constraints. Notice there is an
// error on print. This will be because print is inferred as type any now
// and will result in an error because there is no builtin "print" method for numbers
// and typescript is smart enough to recognized that the generic type could result in
// an error if a the type ends up being number[]
// we need to add a constraint onto type T
function badPrintHousesOrCars<T>(arr: T[]): void {
  for (let i = 0; i < arr.length; i++) {
    arr[i].print();
  }
}
//note that there is no error when trying to pass an array of numbers to the bad function
badPrintHousesOrCars([1, 2, 3, 4]);

// example of how to add constraints
// the
interface Printable {
  print(): void;
}

function printHousesOrCars<T extends Printable>(arr: T[]): void {
  for (let i = 0; i < arr.length; i++) {
    arr[i].print();
  }
}
// here, notice that trying to pass an array of numbers results in errors because the argument
// to the function doesn't match our constraints :)
printHousesOrCars([1, 2, 3, 4]);
// these however, don't display errors.
// note also that we are correctly annotating the types in these cases as well
printHousesOrCars<House>([new House(), new House()]);
printHousesOrCars<Car>([new Car(), new Car()]);
