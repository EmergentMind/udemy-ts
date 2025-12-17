// annotating the arguments and the type that will be returned
// note that this doesn't vet the actual logic inside the function
const add = (a: number, b: number): number => {
  return a + b;
};

// not putting type inference on the return value will result in no  issue when there is nothing returned
const subtract = (a: number, b: number) => {
  a + b; // note there is not return but typescript doesn't complain because it infers the return type  is void
};

// other examples of how to declare functions with output annotation
function divide(a: number, b: number): number {
  return a / b;
}

const multiple = function (a: number, b: number): number {
  return a * b;
};

const logger = (message: string): void => {
  console.log(message);
};

const throwError = (message: string): never => {
  throw new Error(message); // nothing actually ever returned... really rare a function like this actually exists
};

// destructureing
const todaysWeather = {
  date: new Date(),
  weather: "sunny",
};

//the following two example functions both worth the same way but one destructures the arguments within the function and the other
// destructures them within the argument declaration itself
const logWeather1 = (forecast: { date: Date; weather: string }): void => {
  console.log(forecast.date);
  console.log(forecast.weather);
};
logWeather1(todaysWeather);

const logWeather2 = ({
  date,
  weather,
}: {
  date: Date;
  weather: string;
}): void => {
  console.log(date);
  console.log(weather);
};
logWeather2(todaysWeather);
