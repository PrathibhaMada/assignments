let row:number=5;
//for printing rows
for(let i:number=1;i<=row;i++)
{
    let spaces:string="";

    //for printing spaces
    for(let j:number=1;j<=row-i;j++)
    {
        spaces=spaces+" ";
    }
      //for printing stars 
      for(let k:number=1;k<=i;k++)  
    {
       spaces=spaces+"*";
        
    }
    console.log(spaces);

}