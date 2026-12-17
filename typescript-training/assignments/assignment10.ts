//Given array prices
const prices:number[]=[7,1,5,3,6,4];

//variable to store the best day to buy and sell the stock(1-based index)
let buyDay:number=0;
let sellDay:number=0;

//variable to store maximum profit observed so far
let maxProfit=0;

for(let i:number=0;i<prices.length-1;i++)//outer loop:pick each day as potential buying day
    {
   for(let j:number=i+1;j<prices.length;j++)//inner loop:pick each subsequent day as potential selling day
   {
    //caluculate the profit if we buy on day i and sell on day j
     const profit:number=prices[j]-prices[i];

    //If this profit is greater than the current maximum profit
     if(profit>maxProfit)
     {
        //Update maxProfit with new higher profit  
        maxProfit=profit;
        
        //update buyDay and sellDay(convert to 1 based index)
       buyDay= i+1;
       sellDay= j+1;
     }

   }
}
//print result
 if(maxProfit>0)
 {
    console.log("Max Profit is "+maxProfit);
    console.log("Buy the share on day "+buyDay);
    console.log("Sell the share on day "+sellDay);
 }
 else
 {
    console.log("you will loose your money,dont buy this share");
 }
