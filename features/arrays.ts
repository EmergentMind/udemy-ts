const carMakers = ["ford", "toyota", "chevy"]; // auto type inferred to string

const something = []; //auto inferred as any. not wanted!
const somethingelse: string[] = []; //annotate the empty array with the intended type!

const dates = [new Date(), new Date()];

const carsByMake = [["f150"], ["corolla"], ["camaro"]]; // automatically type annotated to 2d array

// example of annotating 2d array
const example: string[][] = [];

// help with inference when extracting values
const car = carMakers[0]; //knows that car is a string based on the array contents
const myCar = carMakers.pop(); //same as above

// prevent incompatible values
carMakers.push(100); //barfs because 100 isn't a string

// help with 'map'
carMakers.map((car: string): string => {
  return car.toUpperCase(); //typescript helps with autocomplete of the toUpperCase method because it knows that the type of 'car' is string
});

// flexible types -  arrays can contain multiple values
const importantDates = [new Date(), "2030-10-10"]; // infers type as string | Date
const importantDates2: (Date | string)[] = []; // annotates type as string | Date
