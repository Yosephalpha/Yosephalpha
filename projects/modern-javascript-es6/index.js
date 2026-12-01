// var can be redeclare and reassignment
// it is a global scoping
var a = 10;
var a = 20;
console.log(a);

var b = 20;
b = 20;
console.log(b);

// let it can not redecler but can reassignment
//  it is blocked scoping

let z = 5;
// let z = 6;     // SyntaxError: Identifier 'z' has already been declared

console.log(z);

let q = 23;
q = 23;
console.log(q);

//  const not redeclered or not reassigned

const r = 56;
console.log(r);

{
  let g = 34;
  var m = 89;
}
console.log(m);
// console.log(g)  block scoping

//  function
//  normale function

function adder(a, b) {
  let c = a + b;
  return c;
}
adder(20, 30);
console.log(adder(20, 30));

const total = (y, e) => {
  let g = y + e;
  return g;
};
console.log(total(10, 60));

const product = (k, l) => k * l;

console.log(product(3, 3));

const carList = {
  name: "Toyota",
  color: "white",
  Year: " 2023",
};
const { name, color, year } = carList;

console.log(carList.name);
console.log(carList.color);
console.log(carList.Year);

var o1 = {
  firstName: "Yoseph",
  lastName: "Mekdim",
};
// es5 object assigning

var o2 = {
  age: 45,
  city: "USA",
};

var o3 = Object.assign(o1, o2);

console.log(o3);

let o4 = {
  firstName: "Tewabech",
  lastName: "Belay",
};

let o5 = {
  age: 37,
  city: "Los Angelese",
};

var o6 = Object.assign(o4, o5);

console.log(o6);

// using spreed opretor

var o3 = { ...o1, ...o2 };
var o6 = { ...o4, ...o5 };

console.log(o3);
console.log(o6);

//  An Avenger is an action movies with a rating of 5 and its from catagory Hollywood  es5

var movieName = "Avenger";
var type = "Action";
var rating = 5;
var catagory = "Hollywood";
// Es5
var output =
  " An " +
  movieName +
  " is an " +
  type +
  " movie with rating of " +
  rating +
  " and it is from catagory " +
  catagory +
  "";
console.log(output);

// es6

var output2 = `An ${movieName} is an ${type} movie with rating of ${rating} and it is from catagory ${catagory}`;
console.log(output2);


// module export and import

 export const student ={
    name: " Hanna",
    batch : "nodeJS"
}

export const item = {
    itemId :  1,
    itemName: "Mustange",
    itemModel : "Ford",
    itemYeare: "2024"
}

var x = new Set()

x.add(1)
x.add(2)
x.add(3)
x.add("Hello")
var result = {a:1, b: 2}
x.add(result)
console.log(x)

// Async / Await

