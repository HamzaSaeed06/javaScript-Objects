///////////// Objects //////////////

///////////// Part 01 //////////////

/// Qno 1 ///

// var car = {
//     brand: "Toyota",
//     model: "Corolla",
//     year: 2025,
// };

// console.log(car.brand);
// console.log(car.model);
// console.log(car.year);

/// Qno 02 ///

// car.color = "Black";
// console.log(car.color);

// delete car.year;
// console.log(car.year)

/// Qno 03

// var person = {
//     name: "Hamza",
//     age: 20,
// };

// console.log(person.age);
// console.log(person[age]);

/// Qno 04 ///

// var student = {
//     marks: 92,
// }

// student.showMarks = function (){
//     alert(this.marks);
// };

// console.log(student.showMarks());

/// Qno 05 ///

// var user = {
//     name: "Ali",
//     address: {
//         city: "Lahore",
//         zip: 54000,
//     },
// };

// console.log(user.address);

/// Qno 06 ///

// var student = {
//     name: "Hamza",
//     rollNo: 25,
//     marks: 92,
// }

// for(var prop in student){
//     console.log( prop, ": ", student[prop]);
// }

/// Qno 07 ///

// var phone = {
//     ram: 4,
//     rom: 64,
//     camera: "24 Megapixels",
// };

// console.log("camera" in phone);

/// Qno 08 ///

// var phone = {
//     ram: 4,
//     rom: 64,
//     camera: "24 Megapixels",
// };

// var count = 0;

// for(var prop in phone){
//     count++;
// }

// console.log(count);

/// Qno 09 ///

// var arr = [];

// var phone = {
//     ram: 4,
//     rom: 64,
//     camera: "24 Megapixels",
// };

// for(var prop in phone){
//     arr.push(prop);
// }

//  console.log(arr)

/// Qno 10 ///

// var animal = {
//     name: "horse",
//     speed: "71 km/h",
//     color: "light Brown",
// };

// var newAnimal = {};

// for(var prop in animal){
//     newAnimal[prop] = animal[prop];
// }

// console.log(newAnimal);


///////////// Part 01 //////////////

/// Qno 01 ///

// function Person(name, age){
//     this.name = name;
//     this.age = age;
// }

/// Qno 02 ///

// var p1 = new Person("Hamza", 20);
// var p2 = new Person("Ali", 20);

/// Qno 03 ///

// function Person(name, age){
//     this.name = name;
//     this.age = age;
//     this.sayHi = function(){
//         alert("Hi", this.name);
//     }
// }

/// Qno 04 ///

// p1.sayHi();

/// Qno 05 ///

// function Person(name, age){
//     this.name = name;
//     this.age = age || 25;
// }

// var p1 = new Person("hamza");
// console.log(p1.age);

/// Qno 06 ///

// p1.city = "Karachi";

/// Qno 07 ///

// function Engine(type){
//     this.type = type;
// }

// function Car(name, model, year, engineType){
//     this.name = name;
//     this.model = model;
//     this.year = year;
//     this.engine = new Engine(engineType);
// }

// var car1 = new Car("Toyota", "Corolla", 2025, "2NZ-FE ");
// console.log(car1.engine.type);


/// Qno 08 ///

// console.log(p1 instanceof Person);

/// Qno 09 ///

// function Car(name){
//     this.name = name;
//     return { brand: name};
// }

// var car1 = new Car("Toyota");
// console.log(car1);

/// Qno 10 ///

// function Student(name, age){
//     this.name = name;
//     this.age = age;
// }

// var students = [new Student("Hamza", 20), new Student("Ali", 20)];


///////////// Part 03 //////////////

/// Qno 01 ///

// function Person(name, age){
//     this.name = name;
//     this.age = age;
// }

// Person.prototype.greet = function(){
//     alert("hi");
// }

/// Qno 02 ///

// var p1 = new Person("hamza");
// var p2 = new Person("ali");

// console.log(p1.greet === p2.greet);

/// Qno 03 ///

// Person.prototype.species = 'Human';

/// Qno 04 ///

// p1.greet = function(){
//     alert('Hi there!'); 
// };

/// Qno 05 ///

// console.log("greet" in p1);

/// Qno 06 ///

// Person.prototype.eat = function(){
//     food = "Pizza";
// };

// Person.prototype.sleep = function(){
//     Duration = 8 + "hours";
// };

/// Qno 07 ///

// function Car(brand, year){
//     this.brand = brand;
//     this.year = year;
// }

// Car.prototype.getInfo = function(){ 
//     return this.brand + ' ' + this.year; 
// };

// var car1 = new Car("Toyota", 2025);
// var car2 = new Car("Honda", 2025);

// console.log(car1.getInfo());

/// Qno 08 ///

// console.log(car1.getInfo === car2.getInfo);

/// Qno 09 ///

// alert(p1.constructor === Person);

/// Qno 10 ///

function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log(this.name + " makes a sound");
};

function Dog(name) {
  this.name = name;
}

for (var key in Animal.prototype) {
  Dog.prototype[key] = Animal.prototype[key];
}

Dog.prototype.bark = function() {
  console.log(this.name + " barks!");
};

var a1 = new Animal("Animal");
var d1 = new Dog("Tommy");

a1.speak();
d1.speak();
d1.bark();  
