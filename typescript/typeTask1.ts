//1 using primitive
type str=string;
let Username:str = "Chintu";
console.log(Username);

//2 usning object
type Car= {brand:string, year:number};
let Tata:Car={
    brand:"Tata",
    year:2025
}
console.log(Tata);

//4 Create a func type that accepts 2 numbers and return a number
type MathOp=(a:number, b:number)=>number;
const add:MathOp = (a:number, b:number)=>{
    return a+b;
}
console.log(add(10,4));


//creata a func type that accepts a string and returns void
type EmptyReturn = (a:string)=>void;
let printMessage:EmptyReturn=(a)=>{
    return a;
}
console.log(printMessage("ihiihih"));

//create a variable multiply using function type and implement using arraw function
let multiply:MathOp = (a,b)=>{
    return a*b;
}
console.log(multiply(2,5));





// //create a funct add with two overload signatures:
// accepts two numbers
// accepts two strings

// function add(a: number, b: number): number;
// function add(a: string, b: string): string;

function addition(a: number | string, b: number | string): number | string {
    if (typeof a==="string" && typeof b==="string") {
        return a + b;
    }
    if (typeof a==="number" && typeof b==="number") {
        return a + b;
    }
    throw new Error("Invalid arguments");
}

// //create an overloaded func print:
// accpts stringf
// acctes number
// print value in console

function print(value:string):void;
function print(value:number):void;

function print(value: string | number): void {
    console.log(value);
}

print("The");