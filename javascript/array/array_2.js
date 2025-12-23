const myarr1=new Array("hello","kida singh","kiwe aa");
const myarr=new Array("hel","ki sin","ki aa");

myarr.push(myarr1);
console.log(myarr);
console.log(myarr[3][2]);





let hi=[...myarr1,...myarr];
console.log(hi);



const flat_ar=[1,2,3,[3,21,2,3,[3,4,2]]];

const fl=flat_ar.flat(Infinity);

console.log(fl);


console.log(Array.isArray(["helo"]));

console.log(Array.from("helo"));


console.log(Array.from({name:"taran"}))

let score=1;
let score2="ehlo"
let score3=["cha","dhi"];

console.log(Array.of(score,score2,score3));
