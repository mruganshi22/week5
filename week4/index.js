//  let myTeam = ["mruganshi","Anchal"];
//  let nums = [1,2,3,4,5];
//  let mix = [1, "two", 3];

//  let number = [1,2,3,4];
//  number.forEach(function(num) {
//       console.log(num+500);
//  })

//  let arr =[ 1,2,3,4,5];
//  let kuchBhi = arr.map(function(item){
//      return 25;
//  })
//  console.log(kuchBhi);

//  let array =[1,2,3,4,5];
//  let event = array.filter(function(val){
//      return val > 2;
//  })
//  console.log(event);

//  let mru = [1,2,3,4,5];
//  let answer = mru.reduce(function(accumulator,val){
//       return accumulator + val;
//  },0);
//  console.log(answer);

//  let anc = [1,2,3,4];
//  let firstEvent= anc.find(function(num){
//      return num % 2 ===0;
//  });
//  console.log(firstEvent);

//  let min = [1,2,3,4];
// let marks = min.some(function(val){
//     return val > 90;
// });
// console.log(marks);

// let anshi = [1,2,3,4];
// let mark = anshi.every(function(val){
//     return val > 90;
// });
// console.log(mark);

// function add(a,b){  //function declaration
//     console.log("Adding numbers");
//     return a+b;
// }
// console.log(add(5,3));

// let fnc = ()=> {  // arrow function
//     console.log("hello webspark walo");
// }
// fnc();

// function greet(name="guest"){
//     return `hi,${name}`;
// }
// console.log(greet());

// function sid(...val){
//     console.log(val);
// }
// sid(1,2,3,4,5,6,7,8,9);

// function sids(val){
//     console.log(val);
// }
// sids(1,2,3,4,5,6,7,8,9);

// let outside = " I am global";
// function sayHello(){
//     let inside = " I am Local";
//     console.log(outside); //accessible
//     console.log(inside);  //accessible
// }
// sayHello();
// console.log(outside); //accessible

//  let square = (num) => {  // arrow function 
//      return num * num;
//  };
//  console.log("square:",square(5));

// let getFullName = (firstName,LastName)=>{
//     return `${firstName} ${LastName}`;
// };
// console.log("fullname:", getFullName("Mruganshi","Nikhare"));

// let title = document.getElementById("title");
// console.log(title);
// console.dir(title);

//  let allItems = document.querySelectorAll(".item");
//  console.log(allItems);

// document.getElementById("heading").innerText="hello webspark";
// console.log(heading);

// let p = document.getElementById("heading");
// p.style.color = "red";
// p.style.backgroundColor = "yellow";
// p.style.fontSize = "30px";
// p.style.justifyContent="center";
// p.style.textAlign= "center";

// let hrefVal = document.getElementById("link").getAttribute("href");
// console.log(hrefVal);

// document.getElementById("pic").setAttribute("src","thor.jpg");
//  let pic = document.getElementById("pic");
//  pic.setAttribute("width","200px");

// let li=document.createElement("li");
// li.textContent= "hello guys";
// document.getElementById("list").removeChild(li);

let scores = [70,85, 90, 60];
for(i of scores){
    console.log(i+5)
}

let numbers = [1,2,3,2,4,2,5];
let count = 0;
for(i of numbers){
    if(i===2){
        count++;

    }
}
console.log(count);

