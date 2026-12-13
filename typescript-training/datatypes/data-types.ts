// Syntax to store data:

//Declaration Variable:Data type=Data;

//typescript ,there are two different catogories of data types

//1.Primitive datatypes
//2.non-primitive datatypes

/***************************************
 ********Primitive Data Types***********
 ************************************* */

 //Number:
 //The datatype that can store numbers with decimal or without decimals is called number datatype.
 //Numbers must be stored without any quotations.
 let num1:number=10;
 let num2:number=10.5;// decimal numbers
 console.log("Number Data type\n");
 console.log(num1);
 console.log(typeof num1);
 console.log(num2);
 console.log(typeof num2);
//String:
//The data type that can store collection of charecters or text values
//string values must be stored with in quotations:either single quotes,double quotes, or backticks.

let firstName:string="Bharath";
let lastName:string="Reddy";

console.log("String Data type\n");
console.log(firstName);
console.log(typeof firstName);
console.log(lastName);
console.log(typeof lastName);

//Backticks will be used to store the dynamic String

//normal string concatenation
console.log("Employee First name is " + firstName + ",and Last Name is "+ lastName);
//dynamic string using backticks
console.log(`Employee First Name is ${firstName},and Last Name is ${lastName}`);

//boolean datatype represents the result of a condition in the form of true or false
let result:boolean=10>5;
console.log(result);
console.log(typeof result);

//undefined represents a variable that has been declared but not assigned to any value Yet.
let empAge:undefined;
console.log(empAge);
//null represents a variable that has been declared and assigned to a null value intentionally
let empSalary:null=null;
console.log(empSalary);

//union(|):Represents more than one datatype within the same variable
let address:string|number|Boolean;

address="hyderabad";
address=500082;
address=true;

//Any
//any represents that any datatype allowed, basically we are removing typesafety from typescript
let empAddress:any;

empAddress="hyderabad";
empAddress=500082;
empAddress=true;

/****************************************************************
 * ****Non-primitive Datatype************************************
 ****************************************************************/
//object: object datatype represents collection of key-value pairs stored together
// An object can hold different types of data together at one place

interface empInfo{
    "id":number,
    "name":string,
    "visa":boolean,
    "address":{
        "city":string,
        "zip":number
    }
}

let empData:empInfo={
"id":1234,
"name":"Bharath",
"visa":false,
"address":{
"city":"Hyd",
"zip":500081
}
}

console.log(empData);
console.log(empData.name);
console.log(empData.address.city);

console.log(empData["name"]);
console.log(empData["address"]["city"]);

//Array data type can be represent a collection of values stored together

let fruits:string[]=["Apple","Banana","Orange"];
let prices:number[]=[100,200,150];
let fruitsAndPrices:(string | number)[]=["Apple",100,"Banana",200,"Orange",150];

console.log(fruitsAndPrices[2]);
console.log(fruitsAndPrices[3]);

//tuple: tuple is an ordered array

//normal array
let empArray:(string|number|boolean)[]=["Bharath",1234,true];
//tuple Array
let empTuple:[string,number,boolean]=["Bharath",1234,true];

//function:
//function is nothing but block of code or a collection of statements written together to complete a specific task.

//Identify the duplicate code and seperate same from actual program
//copy the duplicate code and add it inside the block or curly braces
//update unique name along with the keyword function to each and every block.

function launchBrowserAndLogin(browser:string):void //void represents no data return
{
    console.log(`launch the ${browser} Browser`);
    console.log("Enter the URL :http://www.uat.icici.com/");
    console.log("Enter the Username as 'Bharath'and Password as'Bharath@123' ");
    console.log("Click on the login button");

}

function logoutAndCloseBrowser():void
{
    console.log("logout fron the application");
    console.log("close the browser");

}

function getAccountBalance():number
{
    console.log("Navigate to the Account Balance page");
    let accountBalance:number=100000;
    return accountBalance;
}
function getAccountInfo():(string|number)[]
{
     console.log("Navigate to the Account Info page");
     let accountInfo:(string|number)[]=["Bharath","savings",100000];
     return accountInfo;
}

//calling functions
launchBrowserAndLogin("chrome");

console.log(getAccountBalance());
//let balance:number=getAccountBalance();
console.log(getAccountInfo());
logoutAndCloseBrowser();

//ES6 Data Types(set,Map,Date)
//Set represents collection of unique values
//Map represents collection of key,value pairs
//Date represents a specific point of time

let empIds:Set<number>=new Set();
empIds.add(1234);
empIds.add(1235);
empIds.add(1236);
empIds.add(1237);

console.log(empIds);

//Map represents collection of key value pairs
let empDataMap:Map<string,number|string|boolean>=new Map();

empDataMap.set("id",1234);
empDataMap.set("name","Bharath");
empDataMap.set("visa",true);
console.log(empDataMap);
