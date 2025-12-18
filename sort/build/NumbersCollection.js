"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NumbersCollection = void 0;
class NumbersCollection {
  data;
  constructor(data) {
    this.data = data;
  }
  get length() {
    return this.data.length;
  }
  compare(leftIndex, rightIndex) {
    return this.data[leftIndex] > this.data[rightIndex];
  }
  swap(leftIndex, rightIndex) {
    const leftHand = this.data[leftIndex];
    this.data[leftIndex] = this.data[rightIndex];
    this.data[rightIndex] = leftHand;
  }
}
exports.NumbersCollection = NumbersCollection;
//# sourceMappingURL=NumbersCollection.js.map
