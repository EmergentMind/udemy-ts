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

class Car extends Vehicle {
  // the color arg here doesn't use 'public' modifier because
  // the color field belongs to the Vehicle class
  constructor(
    public wheels: number,
    color: string,
  ) {
    super(color); //super provides arguments to the parent class's constructor
  }

  private drive(): void {
    console.log("vroom");
  }
  startDrivingProcess(): void {
    this.drive();
    this.honk();
  }
}

const car = new Car(3, "red");
car.startDrivingProcess();
