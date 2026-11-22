// Class is a Bulieprint / template for an object 
class Employee {

    // Instance variables - specific for each object (belongs to each object)
    // each object has its own copy
    employeeName;   // public - by default 
    employeeId;     // no readonly in Js
    department;     // no protected in JS
    #salary = 500;         // # = private


    // Static variables - same for all objects / same for the class
    // every object shares the same copy
    static company; 


    // static block - help to INITIALIZE static variabels  
    static {
        Employee.company = "Loopcamp"
    }


    // constructor - helps us to INITIALIZE instance variables
    constructor (name, id){
        this.employeeName = name; 
        this.employeeId = id;
    }

    // Instance methods
    introduce () {
        console.log("I am " + this.employeeName);
    }

    getEmployeeId() {
        return this.employeeId;
    }

    // Static methods
    static getCompanyName () {
        return Employee.company; 
    }

    getSalary () {
        return this.#salary; 
    }

    // Since it is private instance method, not reachabel outside of the class 
    #calculateBonus () {
        return this.#salary * 0.1; 
    }
}

console.log(Employee.company)
// Created two objects 
const employee1 = new Employee("Tom Jerry", 101); 
const employee2 = new Employee("Winnie Pooh", 102); 

console.log(employee1.employeeName);
console.log(employee1.employeeId);
employee1.introduce(); 
console.log(employee1.getEmployeeId() );
console.log(Employee.getCompanyName() );
console.log( employee1.salary ); 
console.log( employee1.getSalary() ); 
//console.log(employee1.calculateBonus());
console.log("-----------------------");
console.log(employee2.employeeName);
console.log(employee2.employeeId);
employee2.introduce(); 



