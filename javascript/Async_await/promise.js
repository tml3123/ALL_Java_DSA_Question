  const promiseOne =new Promise(function(resolve,reject){
    //Do an async task
    //db calls, cryptography, network
    setTimeout(function(){
        console.log('async fun')
        resolve()
    },2000)
  })
  promiseOne.then(function(){
    console.log("promise consumed: ")
  })



  new Promise(function(resolve, reject ){
    setTimeout(function(){
        console.log("asyn hi");
        resolve()
    },2000)
  }).then(function(){
    console.log("as fun");
  })



  new Promise(function(resolve, reject ){
    setTimeout(function(){
        console.log("asyn helo");
        resolve({
            username:"chai",
            email:"tr12@gmail.com"
        })
    },2000)
  }).then(function(user){
    console.log(user);
  })






   
  const promisefour= new Promise(function(resolve, reject){
    setTimeout(function(){
        let error=true;
        if(!error){
            resolve({username: 'taran', password: '1234'})
        }
        else{
            reject('error: something went w: ')
        }
    },2000)
  })
const username=promisefour.then((user)=>
{
    console.log(user);
    return user.username
    
})

.then((username)=>{
console.log(username);

})
.catch((error)=>
{
 console.log(error);
    
})
.finally(()=>console.log("the promise is either resolve or rejected:")
)




const promiseFive =new Promise(function(resolve, reject){
    setTimeout(function(){
        let error=true
        if(!error){
            resolve({
                username : "javascript", password: "123"
            })}

            else{
                reject('ERROR:JS went wrong')
            }
        },2000)
    })

 async function cosumePromiseFive() {
 try {
    const response = await promiseFive
     console.log(response);
 } catch (error) {
    console.log(error);
 }
 }

 console.log(cosumePromiseFive());




//  async function getalluser() {
//  try {
//       const res= await fetch('https://jsonplaceholder.typicode.com/users')
//    const data=await  res.json()
//    console.log(data); 
//  } catch (error) {
//     console.log(error);
    
    
//  }
//  }
//  getalluser()


fetch('https://jsonplaceholder.typicode.com/users')
 .then((RES)=>{
    return RES.json()
 })
 
 .then((dat)=>{
    console.log(dat)
 })
 .catch((Error)=>console.log(Error)
 )