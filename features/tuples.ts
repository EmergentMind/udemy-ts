//object
const drink = {
  color: "brown",
  carbonate: true,
  sugar: 40,
};

// inferred as multiple type array
const pepsi = ["brown", true, 40];
// order of information not important an it breaks down

// define the array as a tuple so that there is meaning to the order of elements
const pepsi2: [string, boolean, number] = ["brown", true, 40];

//alternate using Type alias
type Drink = [string, boolean, number];
const sprite: Drink = ["clear", true, 35];
const tea: Drink = ["brown", false, 0];

// tuples not used all that often in typescript because they aren't clear about what the
// meaning of the data are
