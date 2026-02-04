console.log("helloworld");
console.log(3+4);
console.error("e");
console.warn("w");
let a=19;
console.log(typeof a);
let bool=true;
let und;
let x=5;
let y=10;
console.log(x+y);

let age=20;
if(age>=18){
    console.log("yes");
}
else{
    console.log("no");
}

//array
let arr=[10,20,30,40,50];
console.log(arr[0]);
arr.push(60);
console.log(arr);
arr.pop();
arr.pop();
console.log(arr);

//object
let student={
    name:"bob",
    age:22

}

// function
function add(p,q){
    return p+q;
}
console.log(add(5,7));

//arrow function --> one line code
const multiply=(p,q) =>p*q;
console.log("arrow function", multiply(5,7));

//date
let today=new Date();
console.log(today);

//math
console.log(Math.sqrt(25));
console.log(Math.random());

//string
txt="hello world";
console.log(txt.length);
console.log(txt.toUpperCase());
console.log(txt.includes("html")); //checking if prsent or not

//type conversion
let num="123";
let convert=Number(num);
console.log(convert+10);