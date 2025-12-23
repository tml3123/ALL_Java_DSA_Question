
// object literals
let sy=Symbol("hey kute");

const jsuser={

    name:"tarandeep Singh",
    "short name": "herry",
    [sy]:"hihi",
    class:"btech",
    rollno:12,
    email:"trn12@gmail.com",
    ph_no: 8557980210
}

console.log(jsuser.name);
console.log(jsuser["name"])
console.log(jsuser["short name"])
console.log(jsuser[sy]);

// Object.freeze(jsuser)
jsuser.name="tar"

console.log(jsuser);

jsuser.greeting=function(){
    console.log("helojs user");
    
}
console.log(jsuser.greeting());
jsuser.greeting1=function(){
    console.log(`helojs user, ${ this.name} `);
    
}


console.log(jsuser.greeting1());









 


