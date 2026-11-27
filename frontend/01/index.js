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

//Random password generator

function generatePassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols){
const lowercaseChars = "abcdefghijklmnopqrstuvwxzy";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWYXZ";
const numberChars = "0123456789";
const symbolChars = ".;:-?:=()Ł$ß"

let allowedChars = "";
let password = ""; 

allowedChars += includeLowercase ? lowercaseChars : ""; //ha igaz az includeLowercase,
                                                        // akkor hozzáadja az allowedchars stringhez a lowerchars-t. 
allowedChars += includeUppercase ? uppercaseChars : ""; 
allowedChars += includeNumbers ? numberChars : ""; 
allowedChars += includeSymbols ? symbolChars : ""; 

if(length <0){
    return `(Password length must be at least 1)`;
}
if(allowedChars.length===0){
    return `(at least 1 set of characters needs to be selected)`;
}
for(let i = 0; i<length; i++){
    const randomIdx = Math.floor(Math.random()*allowedChars.length); //max a megengedett karakterek száma lesz, min az 1 ugye.
    password += allowedChars[randomIdx];
}
    return password;
}

const passwordLength = 12;
const includeLowercase = true;
const includeUppercase = false;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(passwordLength, includeLowercase, includeUppercase, includeNumbers, includeSymbols);
console.log(`Generated password: ${password}.`);

//callback: function that is passed as an argument to another function. The hell is that
/*aszinkron műveleteknél használt többnyire. Cool. invoke = to call
"Mikor kész vagy, hvd ezt kövinek" (Fájlbeolvasás...stb)
Órán setTimeout segtségével csináltuk, megnéztük a programban vizuálisan is. 
hello(goodbye); 
function hello(callback){console.log("Hello"); callback; }
function goodbye(){console.log("goodbye");}
ooooooh. Az első function property-nek adod meg a második function nevét, csak nem teszel mögé ()-t. Ha van mögötte, azonnal invoke
Ezzel garantáljuk, hogy a megadott function lesz kövinek megcsinálva. Az eredeti function-unk után. 
Pl. két számot először összeadunk, utána négyzetre emeljük. Vagy összeadjuk, aztán display.
Function, passed as an argument to another function. Értem. Hehe
We make sure the passed function executes AFTER the one completes, not before it, by any chance. 
*/

/* forEach() :apply same function to each element of an array. 
built in foreach: array.forEach(function)
numbers.forEach(display); 
function display(element){console.log(element);}
foreach method provides the element, the index of element, and the array itself behind the scenes. 
function upperCase(element, index, array){array[index]=element.toUpperCase();}
*/

/* .map() =accepts a function, applies it to each element, and egy új tömböt ad vissza
const numbers = [1,2,3,4,5]; 
const squares = numbers.map(square); //kell ugye az új tömb alap, ahova mehetnek a módostott számok
function square(element){return Math.pow(element, 2)} //mit, hanyadikra emeljen
Original numbers még mindig megvannak, nem változnak. 
const students = ["Patrik","Bill","Heidi"];
const studentsUp = students.map(toUpper);
function toUpper(element){return element.toUpperCase();}
*/

/* .filter() : accepts function, applies to each, creates new array by filtering out elements. 
let numbers = [1,2,3,4,5,6,7]
let evenNums = numbers.filter(isEven); //azok az elemek, ahol true lett a bool. Csak azokat adja vissza, amire igaz. 
function isEven(element){return element % 2 === 0;} //we return a bool. HA nincs maradék, true. 
the function you put in the () is referred to as "callback". Obv. 

const words = ["apple", "coconut", "watermelon" , "grape"]
const shortWords = words.filter(shortWords);
function shortWords(element){return element.length<6;}
*/

/* .reduce() : reduce elements of an array to a single value
const prices = [101,324,521,20,55];
const total = prices.reduce(sum); //végigmegy az array elemein, mindegyikre meghvja a sum-ot. 
function sum(accumulator, element){return accumulator + element;} //accumulator = ahova gyűlik (previous element, next element)

const numbers = [2,52,657,787,3123,411,0];
const maximum = numbers.reduce(getMax); //végén accumulatorban tárolt maxértéket kapja meg a const max
function getMax(accumulator, element){return Math.max(accumulator, element)} //math.max kiválasztja a két elem közül a maxot, 
                                        és visszaadja azt az accumulator-ba. 
*/

/*    function declaration vs function expression
reusable block of code        define as values or variables
performs specific task        assign function to variable
function(hello){                const hello2 = function(){console.log("hello");}
console.log("hello");         to invoke, variablename és () -> hello2();
i prefer this
}

setTimeout(callback, amountOfTime); //amount of miliseconds to wait to execute the callback (a function you want)
instead of callback, let's create a function as an argument: 
setTimeout( function(){console.log("Hello");} ,3000) ;
értem, but how is that legal. 

function declaration:                     function expression: 
const numbers = [1,2,3,4,5,6];            const numbers = [1,2,3,4,5,6];
const squares = numbers.map(square);      const squares = numbers.map( function(element){return Math.Pow(element,2);});
                                            we don't name the function name. Anonim, nem kell elnevezni->kevesebb változónév
function square(element){                   
    return Math.pow(element,2);}                
*/

/* arrow functions: good for functions you only use once. (parameters) => code
func dec: function hello(){console.log("hello");}           hello(); to call it
func ex: const hello = function(){console.log("hello")};    hello(); to call it
arrow: const hello = ()=>console.log("hello");              hello(); to call it
You can pass arguments to it when you call it, if you have parameters in the arrow () part. 
const hello = (name)=>console.log(`hello ${name}`);        hello("Anna");
ha több soros a code, amit rni akarsz, {}-be megy az egész. 

const numbers = [1,2,3,4,5,6];
const squares = numbers.map((element)=>Math.pow(element,2));
const evenNums = numbers.filter((element)=> return element % 2 ===0);
const total = numbers.reduce((accumulator,element)=> accumulator + element)
*/

/*objects can represent pl people, products, places
object = {key:value, key:value, function(){}};
methods are functions, that belong to objects. 
const person1 = {
                name:"Spongebob", 
                lastName:"Squarepants", 
                age: 30, 
                isEmployed:true,
                sayHello: function(){console.log("Hi! I'm Spongebob!")},
                sayBye: function(){console.log("Bye everyone!")},
                eat: function(){console.log("I am eating")},
                };
person1.eat();
*/

/* this: reference to the object in where this is used. 
person.name = this.name, ha a person object contextében vagyunk. 
const person1 = { name: "SPongebob", sayHello: function(){console.log(`hi! I am ${this.name}`)}}
person1.sayHello();                     -> hi! I am Spongebob
!!doesn't work with arrow functions!!
*/

/* constructor: method for defininf the properties and methods of objects
function Car(make, model, year, color){
    this.make = make,               this.make amit kap az object, make amit propertyként kapunk meg
    this.model = model,
    this.year = year,
    this.color=color,
    this.drive= function(){console.log(`You drive the ${this.model}`)}
}                                                         we create an instance of the object
const car1 = new Car("Ford","Mustang", "2024", "Red");    our first object is created
const car1 = new Car("Suzuki","Swift", "2001", "White");  our second object is created
*/

/* classes: more structured and cleaner way of handling objects

class Product{
        constructor(name,price){
            this.name = name;
            this.price = price; 
            }
        displayProduct(){                           classon belül nem kell a function keyword
            console.log(`Product: ${this.name}`);}
            console.log(`Product: ${this.price.toFixed(2)}`);}
           }

const product1 = new Product("shirt",50);
product1.displayProduct();
*/

/* static : keyword, ami az osztályhoz tartozik, nem az objecthez, amik kreálva vannak az osztályban. 
class MathUtil{
    static PI = 3.14;           nem kell object ahhoz, hogy használni tudjam ezt a propertyt

    static getDiameter(radius){return radius*2;}  nem kell az osztályban objectnek lenni ahhoz, 
    }                                             hogy meg tudd hvni. 
console.log(MAthUtil.PI);
console.log(MAthUtil.getDiameter(10));

class User{
    static userCount = 0;
    constructor(username){
        this.username=username;
        User.userCount++            //inc the userCount az osztályban. 
                        }           //kreált object can't access the count, ezért nincs person.userCount
        }
console.log(User.userCount);

osztályon belüli sima vs static method: 
simánál ha van benne this.username, user123 eléri. 
static methodnál User.getUserCount(); kell, hogy elérd. Nem éred el user123on keresztül. 
*/

/*inheritance: helps with code reusability, saving lines of code    DRY Don't repeat yourself
class Animal{
    alive= true;
    eat(){console.log(`This ${this.name} is eating`)};
    sleep(){console.log(`This ${this.name} is sleeping`)};
    }
class Rabbit extends Animal{        //child EXTENDS parent
    name = "rabbit";
    run(){console.log(`This ${this.name} is running`);}}        //lehet ugye saját metódusa is
class Fish extends Animal{
    name= "fish"; 
    swim(){console.log(`This ${this.name} is swimming`);}}
class Hawk extends Animal{
    name="hawk";}

const rabbit = new Rabbit();    rabbit.eat(); rabbit.sleep(); console.log(rabbit.alive);
const fish = new Fish();
const hawk = new Hawk();
*/



