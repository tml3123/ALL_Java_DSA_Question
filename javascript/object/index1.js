// const tinderUser= new Object()

const tinderUser={};

tinderUser.name="taran"
tinderUser.id=12

console.log(tinderUser);


const regularuser={
    email: "taran",
    full:{
        hello:"hello",
        kiwe:"kiwe"
    }
}

console.log(regularuser.full.kiwe);


const ob1={1:"a", 2:"b"}
const ob2={3:"c", 4:"d"}

// const ob3={...ob1,...ob2}
const ob3=Object.assign({},ob1,ob2)
console.log(ob3);

let obar=[
    {id:12,
        name:"tarn"
    },
    {
        id:13,
        name:"trn"
    },
    {
        id:14,
        name:"lovi"
    }
]

console.log(obar[1].name);


console.log(Object.keys(ob1));
console.log(Object.values(ob2));
console.log(Object.entries(ob1));




