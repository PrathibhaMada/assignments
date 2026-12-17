//array to store the prices
let prices:number[] = [7,1,5,3,6,4];

let maxProfit:number=0;
let buyDay:number=0;
let sellDay:number=0;

for(let i:number=0;i<prices.length-1;i++)//pick each day as potential buy day
{
    for(let j:number=i+1;j<prices.length;j++)//pick each subsequent day is potential sell day
    {
        let profit:number=prices[j]-prices[i];

        if(profit>maxProfit)
        {
            maxProfit=profit;
            buyDay=i+1;
            sellDay=j+1;//update buy day and sell day(convert to 1 based index)
        }
        
    }
}
//print result
if(maxProfit>0)
{
    console.log("max profit is " +maxProfit);
    console.log("Buy the share on day "  +buyDay);
    console.log("Sell the share on day "+ sellDay);

}else{
    console.log("You are loose your money,dont buy this share");
}