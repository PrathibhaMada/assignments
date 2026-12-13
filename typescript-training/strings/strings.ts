//String:string is a datatype that can store a collection of charecters


//1.storing a string inside the variable
let originalString:string=" Username : Admin | Password : Admin123 ";
 console.log(originalString);

 //2.Method to calculate the total number of charecters available inside the string
 let totalChars=originalString.length;
 console.log(totalChars);

 //3.Get the Character available at the specific index
 let charAtIndex5=originalString.charAt(5);
 console.log(charAtIndex5);

 //4.Reverse the originalstring.
 let reverseString="";
 for(let i= originalString.length-1;i>=0;i--){
     reverseString=reverseString+originalString.charAt(i);
 }
 console.log(reverseString);

 //5.Method to remove all the unwanted Spaces from the string
  console.log(originalString);
 console.log(originalString.trim());

 //6.Method to remove all the spaces from the string
 console.log(originalString.replace(/ /g,""));

 //7.Method to remove all the alphabets from the string
 console.log(originalString.replace(/[a-zA-Z]/g,""));

 //8.Method to remove all the numbers from the string
 console.log(originalString.replace(/[0-9]/g,""));

 //9.Method remove all the speacial charecters from the string
 console.log(originalString.replace(/[^0-9a-zA-z]/g,""));

//10.Method to convert all the characters into uppercase or lowercase
console.log(originalString.toLowerCase());
console.log(originalString.toUpperCase());

//11.Method to Extract part of the text from the string
console.log(originalString.substring(12,17));
console.log(originalString.substring(30,39));

//12.Method to extract part of the text from dynamic string
let splittedString:string[]=originalString.split(" ");
console.log(splittedString);
console.log(splittedString[3]);
console.log(splittedString[7]);

//13.Method to compare two different string values
//==(Loose equality.)=>It will compare only the value by ignoring the datatype
//===(Strict equality)=>It will compare both data along with its datatype
//includes()=>"Original string contains so and so value or not" is what we can verify with this
//startsWith()=>Original string starts with "so and so " value or not?
//endsWith()=>original value ends with so and so value or not

console.log(originalString.includes("Admin"));
console.log(originalString.startsWith(" Username :"));
console.log(originalString.endsWith("Admin123 "));

//14.Convert other datatypes into string.
let std:number=123;
let phno:number=456789;
let stdCode:string=String(std);
console.log(stdCode+phno);

//15.String to other datatypes
let balance="Account balance is $ 19,999.99";
balance=balance.replace(/[^0-9.]/g,"")
let bal:number=parseFloat(balance);//parseInt,parseBoolean can also be used to convert string to respective datatype 
console.log(bal>=10000);
console.log(bal);