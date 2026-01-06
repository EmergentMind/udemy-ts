class Boat {
  color: string = "red";

  @testDecorator
  get formattedColor(): string {
    return `This boat's color is ${this.color}`;
  }

  @logError("Oops boat was sunk in ocean")
  pilot(speed: string): void {
    if (speed === "fast") {
      console.log("swish");
    } else if (speed === "stopped") {
      console.log("nothing");
    } else {
      throw new Error("invalid speed");
    }
  }
}

function testDecorator(_value: unknown, context: ClassMemberDecoratorContext) {
  if (context.kind !== "getter") return;
  console.log(`Decorating getter ${String(context.name)}`);
}

function logError(errorMessage: string) {
  return function (
    originalMethod: (...args: any[]) => any,
    context: ClassMethodDecoratorContext,
  ) {
    if (context.kind !== "method") return originalMethod;

    return function (this: any, ...args: any[]) {
      try {
        return originalMethod.apply(this, args);
      } catch (e) {
        console.log(errorMessage);
      }
    };
  };
}
new Boat().pilot("fast");
new Boat().pilot("stopped");
new Boat().pilot("slow");
