//Arrays:Array is a datatype that can store a list of values

// 1.storing the data within the array
let fruits:string[]=["Apple","Banana","Orange"];
let prices:number[]=[100,200,150];
let fruitsAndPrices:(string | number)[]=["Apple",100,"Banana",200,"Orange",150];

//2.Accessing the data from Array
console.log(fruits);
console.log(fruitsAndPrices[2]);
console.log(fruitsAndPrices[3]);

//3.Adding addtional values to the existing Array at the end
fruits.push("Grapes");
console.log(fruits);

//4.Deleting the existing value from array at the end
fruits.pop();
console.log(fruits);

//5.Adding the additional values to the existing array at the begining
fruits.unshift("Mangos");
console.log(fruits);

//6.deleting the existing value from the exsting array from the begining
fruits.shift();
console.log(fruits);

//Adding or removing values from the existing array in the middle
//syntax :array.splice(index,numberofElementsToBeDeleted,valuesTobeAdded)
fruits.splice(1,2,"Papaya","Grapes");
console.log(fruits);

//8.Find the index of a specific value within the array.
console.log(fruits.indexOf("Apple"));
console.log(fruits.indexOf("Banana"));

//9.creating a new array by extracting part of the values from the existing array
console.log(fruits.slice(1,3));//slice(startIndex,endIndex+1)

//10.merge two different arrays and generate a new array.
let veggies:string[]=["Tomato","Potato"];
let fruitsAndVeggies=fruits.concat(veggies);
console.log(fruitsAndVeggies);

//11.Reverse the values stored inside the array.
fruits.reverse();
console.log(fruits);

//12.Sort the values stored inside the array.
let sortedValues=fruits.sort();
console.log(sortedValues);
