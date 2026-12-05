 import {Employee} from "./ClassAndObjects.ts"; 

 const emp = new Employee("Thomas Shelby", 300); 
 console.log(emp.employeeName);
 emp.introduce(); 
 console.log(emp.getSalary());
 console.log(Employee.getCompanyName()); 


 // emp.department;         //since it is protected -> it can only be accessed within same class and subclass
 // emp.salary;             // since it is private -> it can only be accessed whithin smae class
 // emp.calculateBonus();    // since it is private -> it can only be accessed whithin smae class
 // emp.employeeId = 78;    //  since it is readonly -> it can not be re-assigned. 