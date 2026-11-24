console.log("hello"); 
console.log("I like pizza");

// window.alert("this is an alert");
//comment. Szóval ez ugyanaz, mint c#-ban. 
/* This is a multi line comment
*/ 

/*document.getElementById("myH1").textContent="Hello";
document.getElementById("myP").textContent="I like pizza";

let x; //declaration
x=100; //assignment 

console.log(x); //inspecten van ugye, nem ami megjelenik html-ben. 
console.log("You are ${x} is not x.");
*/

// let fullname="Jane Doe";
// let age=25; 
// let students = 20; // {**} a négyzetre emelés, % a maradékos osztás */ 
// students += 1 ; students--; //operator precedence is létezik itt is amúgy. Hosszúaknál. 
// console.log(students)

//accept user input: window prompt vs html box
// let username;
// username=window.prompt("what's your username"); //ooooh, pop up window
// console.log(username);

//html textbox
let username;
document.getElementById("mySubmit").onclick=function(){
    username = document.getElementById("myText").value; 
    console.log(username);
    document.getElementById("myH1").textContent= `Hello ${username}`; //backtick alt+7, és működik... 
}

//user input mindig string lesz. 
//const nem módostható konstans. 
const PI = 3.14; //const numbers usually full capital letters
let radius;
let circumference;

// radius = window.prompt(`enter radius of circle`);
// radius = Number(radius);
// circumference = 2*PI*radius;

document.getElementById("mySubmit11").onclick=function(){
radius = document.getElementById("myText11").value; 
radius = Number(radius);
circumference = 2*PI*radius; 
document.getElementById("myH3").textContent=  circumference + "cm";
}


//kövi projekt egy counter

const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");
let count = 0; //kezdőérték

//now the button functions
increaseBtn.onclick = function(){
    count++;  //js változót növeljük
    countLabel.textContent = count; //countlabel a js változóval megegyező legyen
}
decreaseBtn.onclick = function(){
    count--;  //js változót csökkentjük
    countLabel.textContent = count; //countlabel a js változóval megegyező legyen
}
resetBtn.onclick = function(){
    count=0;  //js változót alapértékre álltjuk, ami nálunk a 0. 
    countLabel.textContent = count; //countlabel a js változóval megegyező legyen
}

//next one is Math. Math.PI, Math.E, Math.Round(x), Math.Floor(x) mindig lefelé kerekt; Math.Ceil(x) 
/* mindig felfelé kerekt. Math.trunc(x) ellopja a tizedeseket; Math.pow(y,x) négyzetre emel. 
Math.sqrt(x) gyökvonás, Math.log(x); Van sin, cosin, tan; Math.abs(x) abszolút érték; Math.max(x,y,z) megadja
három közül a legnagyobbat; Math.min(x,y,z)
*/

//Kövi projekt: Random number generator
let randomNum = Math.random(); //random számot generál. 
let randomNumBetw06 = Math.floor(Math.random() * 6); // 0 és 6 közötti random számot generál
let randomNumBetw16 = Math.floor(Math.random() * 6)+1; // 0 és 6 közötti random számot generál
console.log(randomNum);

const randomMyButton = document.getElementById("randomRollBtn");
const randomMyLabel1 = document.getElementById("randomMyLabel1");
const randomMyLabel2 = document.getElementById("randomMyLabel2");
const randomMyLabel3 = document.getElementById("randomMyLabel3");
const min = 1;
const max = 6; 
let randomNumber1;
let randomNumber2;
let randomNumber3;

randomMyButton.onclick=function(){
    randomNumber1 = Math.floor(Math.random()*max)+min;
    randomNumber2 = Math.floor(Math.random()*max)+min;
    randomNumber3 = Math.floor(Math.random()*max)+min;
    randomMyLabel1.textContent=randomNumber1;
    randomMyLabel2.textContent=randomNumber2;
    randomMyLabel3.textContent=randomNumber3;
}


