// let name = "Mruganshi";
// const pi =3.14;
// var isStudent= true
// let x;
// let y = null;
// console.log("Name:",name, "datatype:",typeof name);
// console.log("Name:",pi, "datatype:",typeof pi);
// console.log("Name:",isStudent, "datatype:",typeof isStudent);
// console.log("Name:",x, "datatype:",typeof x);
// console.log("Name:",y, "datatype:",typeof y);
// let age ="19";
// console.log(typeof age);
// age = Number(age);
// console.log(typeof age);
// let a ="10";
// let b = 20;
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// let c = 10;
// let d = 2;
// console.log(c**d);
// console.log(c++);
// console.log(c);
// console.log(++c);
// console.log(c--);
// console.log(--c);
// let age = 19;
// age += 4;
//console.log(age);
// let a ='10';
// let b = 10;
// console.log(a==b); //typeof do not check
// console.log(a===b);  //typeof check 
// console.log(a!=b); //typeof check
// console.log(a!==b); //typeof do not check
// console.log(a===b? true:false);
// let firstname ="Mruganshi";
// let lastname ="Nikhare";
// let fullname = firstname +" " +lastname;
// console.log(fullname);
// let age = 18
// if(age>=18){
//     console.log("you can drive")
// }else{
//     console.log("you can't drive")
// }
// let cgpa=8;
// if(cgpa>=9){
//     console.log("A+")
// }else if(cgpa>=8){
//     console.log("B")
// }else{
//     console.log("invalid")
// }
// for(let i = 1; i <= 100; i++){
//     console.log("mruganshi",i);
// }
// for(let i=1; i<=10; i++){
//     console.log(i*2);
// }
// let i = 1;
// while(i<=5){
//     console.log(i);
//     i++
// }
// j = 1
// do{
//     console.log("Mruganshi");
//     j++;
// }while(j <= 10)
for(let i=1; i<=5; i++){
    console.log(`you have finished glass ${i} of water`)
}
console.log("water drinking goal complete using for loop");

let j=1;
while(j<=5){
    console.log(`you have finished glass ${j} of water`);
    j++
}
console.log("water drinking goal complete using while loop");

let k=1;
do{
   console.log(`you have finished glass ${k} of water`);
   k++;  
}while(k<=5)
console.log("water drinking goal complete using dowhile loop");

for(let i=1; i<=5; i++){
    if(i%2==0){
        console.log(`number ${i} even`);
    }else{
        console.log(`number ${i} not even`);
    }
}
console.log("loop with condition complete");
//string
let str = "Mruganshi";
console.log(str);
console.log(str.trim());// to remove extra place
