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

//if statements, else if, else; == (value check) vs === (value and datatype check) != vs !==;
//textbox-ból  érték -> myText.value; age= Number(age) hogy int legyen. 

//.checked property -> determines state of HTML checkbox or radio button 
/*label for="myCheckBox", akkor ha a labelre kattintasz is checkeli a négyzetet. 
radio buttont groupolni name="xy" attribute-tal tudsz. 
*/

/* ternary operator: condition ? codeifTrue : codeifFalse;
let message = age>= 18 ? "You are an adult" : "You are not an adult"; 
*/

/*switches: 
switch(variable){ case variableValueOption1: code; break; 
case variableValueOption2: code;break; 
default: code;}
*/

/* string methods: 
.charAt(index) megadja melyik karakter van azon az indexen;
.indexOf(character) first occurence of character;
.lastIndexOf(character) last occurence of character;
.length karakterszámot adja meg;
.trim() white space levétele;
.includes("character") van-e ilyen karakter benne;
.toUpperCase() .toLowerCase() ;
.repeat(number) Megismétli number-szer a stringet;
.startsWith("character") ; .includes("character") ; .reaplaceAll("-","") ; 
.padStart(15, "0") első, hogy hány karakter legyen az egész, második, hogy mit rakjon be elé, mg annyi karakter nem lesz. 
.padEnd(15, "0") ugyanaz, csak hátulról paddeli 
*/

/* string slicing:
string.slice(startIdx,endIdx); endIdx már nincs benne. Ha startIDx-től végig, nem kell endIdx
Adhatsz meg negatv indexet, akkor hátulról kezdi el levágni. 
string.slice(-4) ha a stringünk Almáspite -> pite
let firstname = fullName.Slice(0, fullName.indexOf(" "));
*/

/* method chaining:
username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase(); 
Első betű nagy lesz, többi kicsi, no white spaces
*/

// logical operators used with booleans: || && ! 

/*while loop már megy
window prompt-nál ha bekért value conditiont beálltod, hogy nem lehet null, addig ugrál fel, mg be nem rsz valamit. 
while vs do-while
*/

//for loops: for(let i = 0; i<=2; i++){} 
// harmadik lehet pl. i -= 3 is, és akkor hármasával lépked. 
// if(i==13){continue;} skips that iteration of the loop

//NUMBER GUESSING GAME

// const minNum= 1;
// const maxNum=100; 
// const answer = Math.floor(Math.random()*(maxNum-minNum+1)+1);

// let attempts = 0;
// let guess;
// let running = true; 

// while(running){
//     guess = window.prompt(`Guess a number between ${minNum} and ${maxNum}`);
//     guess = Number(guess);

//     if(isNaN(guess)){
//         window.alert("Please enter a valid number");
//     }
//     else if(guess < minNum || guess > maxNum){
//         window.alert("Please enter a valid number");
//     }
//     else{
//         attempts++;
//         if(guess < answer){
//             window.alert("Too low, try again")
//         }
//         else if(guess > answer){
//             window.alert("Too high, try again")
//         }
//         else{
//             window.alert(`Congrats! You found it! The answer was ${answer}. IT took you ${attempts} attempts.`)
//             running = false;

//         }
//     }
// }
// //Hell yeah, it works!! Kikommentelem, mert geci idegestő. 

/* function: 
function HappyBirthday(username, age){console.log(`Happy ${age}th birthday to youuuuu ${username}`);} create it
HappyBirthday("Anna", 24); to call it 
section of reusable code duh. Arguments sorrendje számt!! 

function add(x,y){let result = x +y; return result;} let answer = add(2,3); console.log(answer); 
ha eredményt vársz vissza, egyértelműen kell a végére return. 
*/

//variable scope (local vs global):
/*declared inside function: local 
declared outside function: global */

//TEMPERATURE CONVERSION
const tempTextBox = document.getElementById("tempConTextBox");
const temptoFahrenheit = document.getElementById("tempContoFahrenheit");
const tempContoCelsius = document.getElementById("tempContoCelsius");
const tempConResult = document.getElementById("tempConResult");
let temp;

function Convert(){
    if(temptoFahrenheit.checked){
        temp = tempTextBox.value;
        temp=Number(temp);
        temp = temp*9/5+32;
        tempConResult.textContent = temp.toFixed(1) + "fok Fahrenheit";
    }
    else if(tempContoCelsius.checked){
         temp = tempTextBox.value;
        temp=Number(temp);
        temp = (temp-32)*(5/9);
        tempConResult.textContent = temp.toFixed(1) + "fok Celsius";
    }
    else{
        tempConResult.textContent="Select a unit";
    }
}

/*arrays: let fruits = ["apple","orange","pear"];
array. push("coconut"); .pop() legutolsót kiszedi;
array.unshift("mango") elejére rakja
array.shift() első elemet törli
array.length; .indexOf("apple") ha nem létezik, visszaad -1-et. ;
for loop: for(let i=0; i<array.length;i++){}
        for(let fruit of fruits){}
array.sort() ABC sorrendbe rakja őket. 
array.sort().reverse() fordtott ABC sorrendbe rakja; 
.join("-") összeköti --vel az elemeket egy változóba. 
*/

/* spread operator: (...spread)   unpacks the elements
let numbers = [1,2,3,4,5]
let maximum = Math.max(...numbers); //5

stringnél karakterekre szedi. 
let name = "Netti"
let letters = [...name]; //[N,e,t,t,i]

több tömböt is tudunk kombinálni gy:
let foods = [...fruits, ...vegetables, "eggs", "milk"]; 
És hozzá is tudunk rni még. 

rest operator: (...rest)  bundle separate elements to an array
const food1 = "pizza"; const food2 = "hamburger"; const food3="eggs"
function openFridge(...foods){console.log(foods);} 
openFridge(food1,food2,food3,);
*/

//ha képeket akarsz array-be pusholni: 
// images.push(`<img src="dice_images/${value}.png" alt="Dice ${value}">`);
//diceimages.innerHTML = images.join(' ');

