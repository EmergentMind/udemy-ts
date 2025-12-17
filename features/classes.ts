class Vehicle {
  // color: string;
  //
  // constructor(color: string) {
  //     this.color = color;
  // }
  // The above is equivalent to:
  constructor(public color: string) {
    this.color = color;
  }

  protected honk(): void {
    console.log("honk");
  }
}

const vehicle = new Vehicle("orange");
console.log(vehicle.color);

// class Car extends Vehicle {
//     private drive(): void {
//         console.log("vroom");
//     }
//     startDrivingProcess(): void {
//         this.drive();
//         this.honk();
//     }
// }
//
// const car = new Car();
// car.starthiDrivingProcess();
