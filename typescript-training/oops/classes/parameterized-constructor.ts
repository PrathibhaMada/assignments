//class Employee{
 //   //method 1
//
 //   //Before using parameterized constructor
 //   printEmployeeDetails(empId:number,empName:string)
 //   {
 //       //method1
 //       console.log("Employee Id: "+empId);
 //       console.log("Employee Name: "+empName);
 //   }
 //       //method2
 //       printEmployeeProjects(empId:number,empProject:string)
 //       {
 //           console.log("Employee Id: "+empId);
//        console.log("Employee Projects: "+empProject);
//        }
 //       
   //     //method3
  //      printEmployeeRole(empId:number,empRole:string)
//        {
//            console.log("Employee Id: "+empId);
//        console.log("Employee Projects: "+empRole);
//        }
 //       
//}

//Accessing the methods from the class
//let emp=new Employee();
//emp.printEmployeeDetails(1234,"John Doe");
//emp.printEmployeeProjects(1234,"Project A");
//emp.printEmployeeRole(1234,"Developer");

let empId=1234;
class Employee{
    //method 1
    empId:number=0;
    constructor(id:number)
    {
      this.empId=id;//this keyword refers current class instance
    }

    //this meaning current class data,current class method,current class instance

    //After using parameterized constructor
    printEmployeeDetails(empName:string)
    {
        //method1
        console.log("Employee Id: "+this.empId);
        console.log("Employee Name: "+empName);
    }
        //method2
        printEmployeeProjects(empProject:string)
        {
            console.log("Employee Id: "+this.empId);
        console.log("Employee Projects: "+empProject);
        }
        
        //method3
        printEmployeeRole(empRole:string)
        {
            console.log("Employee Id: "+this.empId);
        console.log("Employee Projects: "+empRole);
        }
        
}

//Accessing the methods from the class
let emp=new Employee(1234);
emp.printEmployeeDetails("John Doe");
emp.printEmployeeProjects("Project A");
emp.printEmployeeRole("Developer");