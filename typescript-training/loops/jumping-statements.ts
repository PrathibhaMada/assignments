//jumping statements inside the loop

//break==break entire loop
//continue==it will skip current iteration only,it will continue fron the next iteration
for(let i=1;i<=10;i++)
{
    if(i>=5 && i<=8){
        //break;
        continue;
    }

    console.log(i);
}