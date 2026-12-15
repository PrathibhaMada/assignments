const transactions:number[]=[5000,-2000,3000,-15000,-200,-300,4000,-3000];//created number array and store the values
let creditCount:number=0;
let debitCount:number=0;
let creditedAmount:number=0;
let debitedAmount:number=0;
let suspiciousTransactions:number=0;

//iterate through each transactions in array
for(const amount of transactions)
{
if(amount>0)
{//credit transaction
    creditCount++;
    creditedAmount+=amount;

    //check for suspeciously large credit transactions
if(amount>10000)
   
{
    console.log(`suspecious credit transactionwith amount:${amount}`);
    suspiciousTransactions++;
}
}
else{//debit transactions
debitCount++;
debitedAmount-=amount;// convert to positive
////check for suspeciously large credit transactions
if(amount<-10000)
{
    console.log(`suspecious debit transaction with Amount:${amount}`);
    suspiciousTransactions++;
}
}
}
//final balance
const finalBalance:number=creditedAmount-debitedAmount;

//print summery
console.log("------Transaction summery------");
console.log("Total number of credit Transactions:",creditCount);
console.log("Total number of debit Transactions:",debitCount);
console.log("Total Amount Credited:",creditedAmount);
console.log("Total Amount Debited:",debitedAmount);
console.log("final remaining Amount in the account:",finalBalance);
console.log("Total number of suspicious transactions",suspiciousTransactions);
