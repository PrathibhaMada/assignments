//loop
//execute the set of statements repeatedly
let name:string="Vedanth";
//Before loops
console.log("Vedanth");
console.log("Vedanth");
console.log("Vedanth");
console.log("Vedanth");
console.log("Vedanth");

//After loops
//there are mainly 2 types of loop statements avilable
//for loop==> when we know total number of iterations to be executed before itself
//while loop==> when we dont know the total number of iterations to be executed before
//Syntax:
//for(condition to start;condition to end;interval){
//statements
//}
 for(let i=10;i>=1;i--)
 {
    console.log(`${i}.Vedanth`);
 }
 //While Loop:
 //while(condition to enter)
 //{
//statements
 //}
 let j:number=1;
 let pageLoaded:boolean=false;
 while(j>0){
    if(pageLoaded||j>10){
        break;//Break the loop if page is loaded or j exceeds 10
    }
    //break is called jumping statement,it is going to break entire loop once it is executed

    console.log("Refresh the Page");
    j++;
 }