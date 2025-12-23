const user={
    username:"hitesh",
    price:999,

    welcome:function(){
        console.log(`${this.username} welcome to website`)
        console.log(this)
    }
}

user.welcome()
user.username="sam"
user.welcome()

console.log(this)

// function hi(){
//     console.log(this);
    
// }

// const hi =function (){
//     console.log(this);
    
// }

const hi = () =>{
    let username="hitesh"
    console.log(this)
}


const adtwo=()=>({username:"kikik"})





hi()