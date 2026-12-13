//special loop statements

//for...of loop
//for...in loop
//do ..while loop

//for...of loop==>A for of loop will help us to iterate
// each and every value of an Array
//Array of fruits
let fruits:string[]=["Apple","Banana","Orange"];
for(let i=0;i<fruits.length;i++)
{
    console.log(fruits[i]);
}

//for of loop
//syntax:

//for(let value of Array){
//console.log(value);
//}
for(let fruit of fruits){
    console.log(fruit);
}

//for in loop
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

for(let key in empData)
{
    console.log(key);
    console.log(empData[key as keyof empInfo]);
}
let i:number=0;
//while loop
while(i>0){
    console.log(i);
i++;}

//do-while loop
do{
    console.log(i);
    i++;
}while(i>0)
