//object:A collection of key-value pairs where keys are strings and values can be of any type.
//To create object,1st create Interface it is a template which is having key and respective Datatype.
//storing the data inside the object
interface empInfo{
    "id":number,
    "name":string,
    "visa"?:boolean,
    "salary"?:number,//question mark represents optional properties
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
//Access the data from object
console.log(empData.id);//Access the id
console.log(empData.address.city);//Access the city
console.log(empData.address.zip);//access the zip code
console.log(empData["address"]["zip"]);//Access the zipcode
 //3.adding additional properties to the existing object
 empData.salary=200000;
console.log(empData );
//4.update the existing property within the object
empData.id=1234;
console.log(empData);

//5.deleting the existing property from the object
delete empData.visa;
console.log(empData);

//imp in API testing 6.check if the property exist inside the object
console.log("city" in empData.address);
console.log("visa" in empData);

//7.Get all the keys from the object.
console.log(Object.keys(empData));
console.log(Object.keys(empData.address));

//8.Get all the values  from the object
console.log(Object.values(empData));
console.log(Object.values(empData.address));

//8.Get all the values  from the object
console.log(Object.entries(empData));
console.log(Object.entries(empData.address));

//10.Iterate all the keys and values from the object by using for-in loop
for(let key in empData){
    console.log(``)
}

//10.Iterate all the keys and values from the object by using for in loop

for(let key in empData){
    console.log(`${key}:${empData[key as keyof empInfo]}`);
}
for(let key in empData.address){
   console.log(`${key}: ${empData.address[key as keyof typeof empData.address]}`);
}
//11.Verify the datatype of specific property within the object
console.log(typeof empData.id);
console.log(typeof empData.address);

//12.Merging two objects together and cobining them as a single object
interface projInfo{
    "projName":string,
    "teamSize":number
}

let proj:projInfo={
    "projName":"Creatio",
    "teamSize":20
}

let mergedObjects={...empData , ...proj};
console.log(mergedObjects);