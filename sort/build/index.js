"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Sorter {
  collection;
  constructor(collection) {
    this.collection = collection;
  }
  sort() {
    const { length } = this.collection;
    // bubble sort but good for demonstration
    for (let i = 0; i < length; i++) {
      for (let j = 0; j < length - i - 1; j++) {
        // adding `instanceof` is a "Type Guard" that restores access to all the properties and methods available to
        // Array even though there is a type union in the constructor ( number[] | string ) that
        // would normally, only allow access to properties and methods common to _both_ string and Array
        // `instanceof` works as a type guard for object types (functions, objects, array, etc) but not for primitive types
        // See `typeof` below for type guarding primitive types
        if (this.collection instanceof Array) {
          if (this.collection[j] > this.collection[j + 1]) {
            const leftHand = this.collection[j];
            this.collection[j] = this.collection[j + 1];
            this.collection[j + 1] = leftHand;
          }
        }
        // If collection is a string handle a different way
        // `typeof` is a different Type Guard that lets typescript know we want to restore access to
        // the properties and methods available to strings. `typeof` _only_ works as a for type guard
        // for primitive types number, string, boolean, and symbol.
        if (typeof this.collection === "string") {
        }
      }
    }
  }
}
const sorter = new Sorter([10, 3, -5, 0]);
sorter.sort();
console.log(sorter.collection);
//# sourceMappingURL=index.js.map
