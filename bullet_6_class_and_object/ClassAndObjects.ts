// Class is a Bulieprint / template for an object 
export class Employee {

    // Instance variables.
    // each object has its own copy
    public employeeName!: string;       // accesible everywhere 
    readonly employeeId!: number;       // sets only once, cant change 
    protected department!: string;      // same class + child class
    private salary: number = 500;            // same class only 

    // Static variables - same for all objects / same for the class
    // every object shares the same copy
    static company: string; 

    
    
    // static block - help to INITIALIZE static variabels  
    static {
        Employee.company = "Loopcamp";
    }


    // constructor - helps us to INITIALIZE instance variables
    constructor (employeeName: string, employeeId: number){
        this.employeeName = employeeName;
        this.employeeId = employeeId; 
    }

    // Instance methods
    public introduce (): void  {
        console.log(`I am ${this.employeeName}`);
    }

    getEmployeeId(): number {
        return this.employeeId;
    }

    // Static methods
    static getCompanyName(): string  {
        return Employee.company; 
    }

    getSalary (): number {
        return this.salary; 
    }

    private calculateBonus () {
        return this.salary * 0.15; 
    }
}

/*
console.log(Employee.company)
// Cretaed two objects 
const employee1 = new Employee("James Bond", 201); 
const employee2 = new Employee("Micky Mouse", 202); 

//employee1.department; 
//employee1.salary; 
//employee1.calculateBonus();

console.log(employee1.employeeName);
console.log(employee1.employeeId);
employee1.introduce(); 
console.log(employee1.getEmployeeId() );
console.log(Employee.getCompanyName() );
//console.log( employee1.salary ); 
console.log( employee1.getSalary() ); 
//console.log(employee1.calculateBonus());
console.log("-----------------------");
console.log(employee2.employeeName);
console.log(employee2.employeeId);
employee2.introduce(); 
console.log(employee2.getEmployeeId() );
*/
