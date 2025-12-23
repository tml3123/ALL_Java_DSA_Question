function addtwonum(num1,num2){
    let res=num1+num2
    return res;
}

const result=addtwonum(2,5)
console.log("result: ", result);


function loginUserMessage(username){
    if (username===undefined){
        console.log("please enter a username: ");
        
    }
    return `${username} is a good boy`
}

// console.log(loginUserMessage("taran"));

console.log(loginUserMessage());

