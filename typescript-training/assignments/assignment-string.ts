let sentence:string = "Java programming is fun and challenging";

//Count the total number of words in the sentence.

let splittedsentence:string[]=sentence.split(" "); //split the sentence and stored in string array
console.log(splittedsentence);
let countNumberOfWords:number=splittedsentence.length;
console.log(`Total number of words in sentence ${countNumberOfWords}`);

//Print the sentence words in reverse order.

splittedsentence.reverse();
console.log(splittedsentence);

//Convert the first character of each word to uppercase and print original sentence
let words:string[]=sentence.split(" ");
let originalString:string="";
//for(let i:number=0;i<=words.length;i++){

//let word=words[i];
//console.log(word);
//}
for(let word of words)
{
    originalString=originalString+word.charAt(0).toUpperCase()+word.slice(1)+" ";
}
console.log(`Original sentence:${sentence}`);
console.log(`Converted sentence:${originalString}`);






