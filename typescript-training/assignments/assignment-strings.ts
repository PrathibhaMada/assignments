// Write a program to search for all occurrences of a “Java” word in the paragraph and print their indexes

//1. Find total number of occurrences
//2. Print count and Indexes of the word

let count:number=0;
let index:number=0;
let indexes:number[]=[];
let paragraph:string = "Java is a popular programming language. Java is used for web development, Java can run in mobile applications, and more.";

let splitParagraph=paragraph.split(" ");
for(let words of splitParagraph)
{
    if(words==="Java")
{
     count++;
     indexes.push(index);

}     
     index = index + words.length + 1;

}
console.log("Total number of occurances ",count);
console.log(`indexes:${indexes}`);
