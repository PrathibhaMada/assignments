//if-else conditional statements
let percentage:number=96;

if(percentage>=90)
{
    console.log("Grade :'A'");
    if(percentage>=95)
    {
        console.log("Your Eligible for GoldMedal");
    }
    else
        console.log("Your not Eligible for GoldMedal");
    
}else if(percentage>=80){
    console.log("Grade 'B'");
}else if(percentage>=70){
    console.log("Grade 'C'");
}else if(percentage>=60){
    console.log("Grade 'D'");
}else
{
    console.log("Grade F")
}

//switch case statement

let environment="prod";

switch(environment){
    case "dev":
        console.log("devlopment environment");
        break;
    case "prod":
        console.log("Production Environment");
        break;
     case "test":
        console.log("testing Environment");
        break;
      default:
        console.log("Unknown environment"); 
                
}


