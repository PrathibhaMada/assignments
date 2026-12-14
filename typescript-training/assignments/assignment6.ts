//A Prime number is a number greater than 1
//that is divisible by 1 and itself.
//prime number start from 2.
//Example:2,3,5,7,11,...
 const input:number=7; //input number to check prime

 let prime:boolean=true;//assume number is prime intially(by default)
 //check number is less than 1 or equal to 1
 //because prime number starts from 2
 if(input<=1)
 {
console.log(input + " is not a prime number");
   prime=false;//set prime to false for 1 and 0 and negative numbers
 }

 //loop from 2 to input-1 to check if any number divides input
 for(let i:number=2;i<input;i++)
 {
    if(input % i === 0)
    {
        prime=false;
        break;//optional optimization
    }
 }
 //final divisor after checking all possible divisiors
 if(prime)
    {
        console.log(input +" is a prime number");
        prime=true;
    } 
    else{
        console.log(input +" is not a prime number");
    }