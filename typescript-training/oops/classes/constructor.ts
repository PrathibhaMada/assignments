//constructor:A constructor is a default method created by the class, and we are going to use this constructor method to intialize the object

//In typescript ,there are two different types of constructors availble
//1.Default constructor
//2.parameterized constructor

class Employee{
    //Default constructor
    constructor(){

    }
    readonly empId:number=1234;
    empName:string="Bharath";
    empSalary:number=50000;

    //method
    employeeProject():string
    {
        let empProject:string="Project A";
        return empProject;
    }

}

//Accessing the data from class

let obj=new Employee();//object
console.log(obj.empId);
console.log(obj.employeeProject());
