function evaluateLoan(customerName :string,
creditScore:number,
income:number,
isEmployed:boolean,
debtToIncomeRatio:number):void
{
console.log("Loan evaluation result for "+customerName);

if(creditScore>750)
{
console.log("Loan is automatically approved:Excillent creditscore");
}
else(creditScore>=650 && creditScore<=750)
    {
        if(income>=50000)
        {
            if(isEmployed)
            {
                if(debtToIncomeRatio<40.0)
                {
                  console.log("The DTI ratio is less than 40%, the loan is approved.");
                }
                else
                {
                    console.log("The DTI ratio is Greater than 40%, the loan is denied.");
                }
            }
            else    
            {
             console.log("Loan denied:Customer is not employed");
             }
            }
        else
        {
            console.log("Loan is denied:income is less than required");
        }
    }
    
            console.log("loan denied:creditscore is too low");
     
    } 
    


    evaluateLoan("john Doe",720,55000,true,35.0 );
