//class=> class is a template or datatype that can hold different types of data and methods together at one place

//creating employee class to store employee information

//let,const and function are not allowed inside class body for defining data members and methods
class Employee
{
    //data members
    empId:number=1234;
    empName:string="john doe";
    empSalary:number=50000;

    //methods
    employeeProject():string{
        let empProject:string="Project A";
        return empProject; 
    }
}