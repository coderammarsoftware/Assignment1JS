//---1
let name = "Ammar";
let age = 13;
let occ = "developer";
let email = "ahmerammar043@gmail.com"; 
let phone = "+92 314 03133359";
const institute = "Jawan Pakistan"; 
let education = "Under Matric";

document.write(`
  Name: ${name} <br>
  Age: ${age} <br>
  Occupation: ${occ} <br>
  Email: ${email} <br>
  Phone Number: ${phone} <br>
  Institute Name: ${institute} <br>
  Education: ${education}
`);

//---2
// var

var a = "Muhammad";   // declare with var
var abc;              // undefenindda
abc = "Faraz";        // reassign
console.log(abc);     // farax

var a = "Muhammad Ammar";   // can be redeclared

// function var
function abcD() {
    var a = "Awais";  
    console.log(a);   // output = Awais
}
abcD();


// Let

let b = "Hello";     
b = "Hi";            // can be reassigned not be redeclareeeeeeee
console.log(b);      // Hi

function hibye(){
    let b = "Inside Block";
    console.log(b);  // output will be = Inside Block
}
console.log(b);      // output will ve : Hi


//const

const c = "Fixed";   //can't be reassign or declareee 
console.log(c);      // output will = fixed

function cnst() {
    const c = "Block Const";
    console.log(c);  // uput will Block Const
}
cnst();

console.log(c);      // output will veb fixed

