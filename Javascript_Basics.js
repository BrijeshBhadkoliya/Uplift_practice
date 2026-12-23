// ## Synchronous 

// console.log("Start Code");

// (function(){
//     console.log("Hello Coder");
// })();

// console.log("End To Codeing");


// OutPut :
//           Start Code
//           Hello Coder
//           End To Codeing



// Note : Upper Code is SYnchronous it work Line By Line like first print 'Start Code' and then second print is 'Hello Coder' and the last preint is 'End to Codeing'.

// Issue : When performing large-sCale file and complex code Exucation Sometime, Issue Like the Code hanging can arise.

// Solution : The Solution is Use Asynchronous Progaraming Example : Async/Await, Priomes, CallBack



// Now Try It

// Async Await Promices

// (async function (){
//    async function SecFun(){
//        await Promise.resolve(); 
//         console.log("Third LIne")
//     }

//     await SecFun()
// })();

// Noraml Print

// console.log("Frist Lin");

// Callabck

// setTimeout(()=>{
// console.log("Second Line");
// }, 0);


// Promices Work 

// (function (){
//     return new Promise((resol, rejec)=>{
//         resol("4 Line")
//     })
// })().then((res)=> console.log(res));

// OutPut :
//          Frist Lin
//          Third LIne
//          4 Line
//          Second Line


// JavaSript Life Cycle 


// JavaScript Code
// |
// v
// (Call Stack)  -----> Normal SynC Code
// |
// |---> Async work (setTimeout / API) ---> [ Node / Web APIs ]
// |                                               |
// |                                               v
// |                                     (When work is finish)
// |                                               |
// |                           +-------------------+-------------------+
// |                           |                                       |
// |                           v                                       v
// |                  [ Microtask Queue ]                     [ Macrotask Queue ]
// |                  (Promises / await)                        (setTimeout)
// |                           |                                       
// +--------------------> (Event Loop)




// Spred ANd Rest (...nums)

// SPred 

//    let  Arr = [1,2,3]
//   let Arr2 = [...Arr,4,5];


// console.log("Arr2", Arr2);

// OutPut :  [1,2,3,4,5]

// Notes: Marge Two Are is Call Spred


// Rest 

// const sum = (...Arr) =>{
//   return Arr.reduce((acc, val) => acc + val, 0);
// }

// console.log(sum(1,2,3))


// OutPut : 6

// Notes: Rest Oprator is Mainly use for multiple value insert insinlge parameters.



// Eception Handling

// try {
//     console.log("runnig code")
// } catch (error) {
//    console.log("working COde") 
// }finally{
//    console.log("Finale Code") 

// }

// Note : if after the runnig code  the code given any error so terminal are not stop running gernly print error and run next code and handle ervry run time errors

// String Methods 

   // toUpperCase()
   // toLowerCase()
   // length()
   // slice()
   // split()
   // replce()
   // indexOf()
   // includes()
   // lastindexOf()
   // trim()
   // substring()
   // repeat()
   // concat()

// Arry Method


// .map()
// .foreach()
// .filter()
// .reduce()
// .find()
// .findOne()
// .indexOf()
// .includes()
// .reverce()
// .join()
// .trim()
// .push(),  .pop()
// .shift(), .unshift()
// .slice()
// .splite()


// object can wiret key and value pairs like

// let obj = {
    // name:"ddd" // 'name' is key and 'ddd' is value
// }

// Object Methods 

// obj.keys()
// obj.values()
// obj.entires()
// obj.assign()
// obj.create()


// Diffrence Of For..in And For..of 

// for... of 

// const colors = ["r", "g", "b"];

// for (const color of colors) {
//   console.log(color); // Output: "r", "g", "b"
// }

// for...of  is given directly value like r,g,b

// for...in

for (const index in colors) {
  console.log(index); // Output: "0", "1", "2"
}

// and for...in  is given index like 0,1,2






// OOPs consepts 


// 1. Encapsulation : hides data and keeps certain data private.
// 2. Abstraction   : hide unecessary part of class
// 3. Inheritance   : one class methods use other classes it's call inheritance
// 4. Polymorphism  : sem name and diffrent work are cdall polymorphism



// Closure  Consepts 

 let a = 2
 
 function send(){
    let b = 2
     function third(){
        let c = 3
        return a + b + c;
     }
     third();
 }

 console.log("send",send());

//  OutPut : 7

// inner funcaton can acssess outer values but outer fuction is not acess in innvalue then cal Closure



// Hoisitng


// Notes : after the running JS Code  first the interpriter is sotre evry function, varibles values in memory. var  assgne store 'undefind' , let and const thorw in TDZ (Temporal Dead Zone) and function are as it is store  so this is Hoisting

// Benefit: If I call a function before creating it, we can still access and execute it—this is the main benefit of Hoisting.

// Opretors

// 1. Arithmatic Opretor : + , - , * , /, % 
// 2. Assignble Opretor : +=, -=, *=, /= , %= , **
// 3. Comparisonal Opretors : < , >, <=, >=, != , !==, ==, ===
// 4. Logical Opretors : &&, || , !
// 5. Tornary Opretors : ? ... : (it's work like if...else)