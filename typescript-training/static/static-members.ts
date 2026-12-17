class Employee{
    //data members
    static empId:number=1234;
    empName:string="Bharath";
    empSalary:number=50000;

    //methods
    employeeProject():string
    {
        let empProject:string="Project A";
        return empProject;
    }
    static employeeRole():string
    {
        let empRole:string="Developer";
        return empRole;
    }

}

//Accessing the data from class
console.log(Employee.empId);
console.log(Employee.employeeRole);

let obj=new Employee();
console.log(obj.empName);
console.log(obj.empSalary);
console.log(obj.employeeProject);
