const myarr=[1,2,4,4,43,34];

const myarr1=new Array("hello","kida singh","kiwe aa");

console.log(myarr1[2]);
myarr1.push("chal ooye");
myarr1.unshift("hello");
myarr1.shift();
console.log(myarr1);

let helo=myarr1.includes("hello")
console.log(helo);

const newarr=myarr1.join();
console.log(newarr);

const my=myarr.slice(1,3);
console.log(my);

const my1=myarr.splice(1,3);
console.log(my1);
console.log(myarr);

