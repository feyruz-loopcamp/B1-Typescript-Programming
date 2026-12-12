import {Shape, Circle, Square, Rectangular, Cube, Cylinder, Volume} from "./Inheritance_Abstraction_Interface.ts";

// let shape = new Shape (); // CanNOT create an instance (object) of abstract class
// let volumne = new Volume(); 


//Polymorphism: an object taking different forms. [ITSELF, PARENT class, INTERFACE]
// for the object to take different forms, the class has to have Inheritance.
// The following objects have refence of ITSELF 
// REFENCE-ITSELF = actual object 
let circle = new Circle (3); 
let square = new Square (4); 
let rectangul: Rectangular = new Rectangular (5, 10); 
let cube: Cube = new Cube(5); 
let cylinder: Cylinder = new Cylinder (5, 10); 


console.log(circle);
console.log(square);
console.log(rectangul);
console.log(cube);
console.log(cylinder);

console.log("-----------------------------------------------");

// REFENCE-PARENT = actual object 
let c1: Shape = new Circle (3); 
let s1: Shape = new Square (44); 
let r1: Shape = new Rectangular (55, 100);
let cb1: Shape = new Cube (55);
let cl1: Shape = new Cylinder (55, 100);

// ITSELF, PARENT Class, INTERFACE
let cl2: Volume = new Cylinder (55, 100);
let cb2: Volume = new Cube (55);



console.log("-----------------------------------------------");

// Reference side determines if it is reachable, 
// Object side determines which to execute
// Access might get limited 
let c2: Shape = new Circle (8); 
c2.reach(); 

console.log("-----------------------------------------------");
interface Z {}
class A {}
class B extends A {}
class C extends B implements Z{}

let c: Z  = new C (); 
// Itself: C
// PARENT class: B
// PARENT class: A
// INTERFACE: Z



