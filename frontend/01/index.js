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

/* .map(föggvéyn) =accepts a function, applies it to each element, and egy új tömböt ad vissza
const numbers = [1,2,3,4,5]; 
const squares = numbers.map(square); //kell ugye az új tömb alap, ahova mehetnek a módostott számok
function square(element){return Math.pow(element, 2)} //mit, hanyadikra emeljen
Original numbers még mindig megvannak, nem változnak. 
const students = ["Patrik","Bill","Heidi"];
const studentsUp = students.map(toUpper);
function toUpper(element){return element.toUpperCase();}
*/

/* .filter(függvény) : accepts function, applies to each, creates new array by filtering out elements. 
let numbers = [1,2,3,4,5,6,7]
let evenNums = numbers.filter(isEven); //azok az elemek, ahol true lett a bool. Csak azokat adja vissza, amire igaz. 
function isEven(element){return element % 2 === 0;} //we return a bool. HA nincs maradék, true. 
the function you put in the () is referred to as "callback". Obv. 

const words = ["apple", "coconut", "watermelon" , "grape"]
const shortWords = words.filter(shortWords);
function shortWords(element){return element.length<6;}
*/

/* .reduce(függvény,alapértékHaVan) : reduce elements of an array to a single value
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

/*
super : keyword to access parent's(superclass') ctor, methods or properties. 
this=this object; super=parent 

class Animal{
    constructor(name, age){
    this.name=name;
    this.age=age;
    }
    move(speed){console.log(`The ${this.name} moves at the speed of ${speed}mph`);}
}
class Rabbit extends Animal{
    constructor(name, age, runSpeed){
        super(name, age);                //calling parent's ctor
                                        //before we can use "this" keyword, we have to call the 
                                       //ctor of the parent.
        this.runSpeed = runSpeed;
        }
        run(){console.log(`This ${this.name} can run`);
              super.move(this.runSpeed);}
        }

const rabbit = new Rabbit("Bob", 2, 25);   //példányostás
rabbit.run();
*/

/* getters and setters: makes property readable and writeable. Special method
Validate and modify a value when reading/writing a property
Class Rectangle{
    constructor(height,width){this.width = width; this.height =height;}
    set width(newWidth){if(newWidth>0){this._width = newWidth;}       //_ signals private property
                        else{console.error("Width must be a positive num");}}                
    set height(newHeight){if(newHeight>0){this._height = newHeight;}      
                        else{console.error("Height must be a positive num");}}                
    get width(){return this._width;}
    get height(){return this._height;}
    get area(){return this._width*this._height;}  //akár olyat is elérhetünk gy, ami nem prop, hanem method
                }                                  //nem property, hisz nincs ctorban, de úgy viselkedik a getter miatt. 
Getter és setter segtségével akár később is módosthatjuk a megadott értékeket. 
const rectangle = new Rectangle(3,4);
rectangle.width = 5;
When you go through setters, you can make conditions to validate data. 
When you go through getters, you can add additional logic too pl. return `${this._height.toFixed(1)} cm^2`;
*/

/* destructuring: extract values from arrays and objects, and assign them to variables
[] -> array
{} -> object
let a = 1; let b = 2; 
[a,b] = [b,a] --> a=2, b=1 values swapped
-You can swap 2 elements in an array too: 
const colors = ["red","blue","green","white","black"];
[colors[0],colors[4]] = [colors[4],colors[0]];
-assign array elements to variables: const[firstColor,secondColor,thirdColor, ...extraColors] = colors -->red,blue,green, [white,black]
-extract values from objects: const {firstName, lastName, age, job="unemployed"} = person1; //person1 adatait kapod meg ezekbe a változókba mentve
- destructure in function parameters: function displayPerson({firstName,lastName,age,job}){console.log(`Name: ${fistName} ${lastName} age:${age} job: ${job}`)}
displayPerson(person1);
job = "unemployed"-dal set default value. Ha van value az objectben ennél is, felülrja az object value-je. 
*/

//nested objects are objects inside objects. Child object enclosed in parent object. Pl person-nak van kontakt infó, billing infó objectjei, amiknek ugye saját propertyk vannak. 
//objects can also contain arrays. person.address.street[0] akár
//cycling through it: for(const property in person.address){console.log(person.address[property]);}
//constructor(name,age,...address){this.name=name;this.age=age;this.address=new Address(...address);}
//constructor(street,city,country){this.street=street;this.city=city;this.country=country;}
// const person1 = new Person("Bob",30,"Kis köz 9","Pécs","HU");

//array of objects

const fruits = [{name: "apple", color:"red", calories:95 },
                {name: "orange", color:"orange", calories:45},
                {name: "banana", color:"yellow", calories:105},
                {name: "coconut", color:"white", calories:159}];
//fruits[0].name --> apple          fruits[2].calories -->105
fruits.push({name:"grape", color:"purple",calories:62});
fruits.pop; //removes the last one 
//.splice is működik, forEach() is, 
fruits.forEach(fruit => console.log(fruit.color));
const yellowFruits = fruits.filter(fruit => fruit.color === "yellow");
console.log(yellowFruits);
const maxFruit = fruits.reduce((max,fruit) => fruit.calories>max.calories ? fruit : max);

/* sort() :method to sort elements of an array. Sorts strings in lexicographic order, nem ABC
(alphabet+nums+symbols)
let fruits = ["apple","banana","watermelon","peach"];
fruits.sort();                                          //ABC sorrendben adja vissza
let numbers = [1,4,6,2,10,9,8,7,5];
numbers.sort();                                         //1,10,2,3,4,5,6,7,8,9-ként adja vissza
treats numbers as strings. gy kell paraméternek custom functiont megadni... 
numbers.sort((a,b)=>a-b);       //valuet ad vissza, -/0/+ valuet. Sort a returned value-ket adja vissza.10 a végére kerül. 
                                //for reverse, say b-a
You can sort objects too inside of an array: 
people.sort((a,b)=> a.age - b.age); 
string-nél: a.name.localeCompare(b.name) kell az a.age helyett, erre figyelj!
*/

/* shuffle elements of an array   :  Fisher-Yates algorithm

function shuffle(array){                                  //13 eleműnél utolsó index 12, ezért -1
    for(let i = array.length-1; i > 0; i--)
        {const random = Math.Floor(Math.random()*(i+1)); //we swap the i. card with a random in the array
        [array[i],array[random]] = [array[random], array[i]] //based on the random num we rolled, with destructuring
        }
                        }
function shuffle(cards);
*/

/* Date objects  : dates and times, can be changed and formatted
const date = new Date();   --> ha ezt kiiratod, aktuális időt rja ki. 
Ha szeretnéd formázni, mehet const date = new Date(2024,0,1,2,3,4,5)  (Year, month, day, hour, minute, second, ms)
const date = new Date(0);  --> time since epic (mióta géped időt számol. miliseconds-ben)
*/ 
const date = new Date(0);
console.log(date);
//date
//     .getFullYear(); .getMonth(); .getDate(); .getHours(); .getMinutes(); .getSeconds; 
//     évet            hónapot(0-11)   napot        órát        percet       másodpercet
//     .getDay();
//    hét napját számmal (0-6)
//date.set-tel beállthatod az időt amúgy 
//date.setFullYear(2025);  -->ha kiiratod, 2025-öt ad vissza onnantól kezdve a változódban. 
//you can set dates with strings too obv: const date1 = new Date("2023-01-01");
// you can compare two dates too. Nem kell megadnod milyen formátumban van hueheuhueheue

/* closure: function inside another function. Used frequently in React, Vue, Angular. 
function outer(){
    let message = "Hello";
    function inner(){
        console.log(message);
                 }
        inner();
        }
outer();
 you can't directly call the inner function from main. 
 hogy elérd az eredményeit, outerbe mehet return {functionName1, functionName2}; gy objectet ad vissza
 Return an object with reference to the inner functions. 
 const game = createGame(); game.increaseScore(5);
 closure maintains the state of variable, and makes it private. Rakhatnánk a function-on kvülre a variable-t
 de akkor nem lenne ugye private. 
*/

/* setTimeout(callback, delay)  : allows to schedule execution of function after an amount of time (ms)
function sayHello(){console.log("Hello");} 
const timeOutId = setTimeout(sayHello, 3000);                 works with anonim and arrow functions too
clearTimeout(timeoutId) can cancel timeout before it triggers
*/

// DIGITAL CLOCK PROGRAM    
function updateClock(){
    const now = new Date();
    const hours = now.getHours().toString().padStart(2,0);
    const minutes = now.getMinutes().toString().padStart(2,0);
    const seconds = now.getSeconds().toString().padStart(2,0);
    const timeString = `${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000);  //mint a setTimeout,csak folyamatosan hvja a megadott callback-et, megadott időnként(ms)

//STOPWATCH PROGRAM
const SWdisplay = document.getElementById("SWDisplay");
let SWtimer = null;
let SWStartTime = 0;
let SWelapsedTime = 0;
let SWisRunning = false;

function SWStart(){
    if(!SWisRunning){
        SWStartTime = Date.now()- SWelapsedTime;
        SWtimer = setInterval(SWupdateDisplay, 10);
        SWisRunning = true;
    }
}
function SWStop(){
    if(SWisRunning){
        clearInterval(SWtimer);
        SWelapsedTime = Date.now() - SWStartTime;
        SWisRunning = false; 
    }
}
function SWReset(){
    clearInterval(SWtimer);
    SWStartTime = 0;
    SWelapsedTime = 0;
    SWisRunning = false;
    SWdisplay.textContent= "00:00:00:00";
}

function SWupdateDisplay(){
    const SWcurrentTime = Date.now();
    SWelapsedTime = SWcurrentTime - SWStartTime;

    let SWhours = Math.floor(SWelapsedTime / (1000*60*60)); //since ms-ben adná meg az időt
    let SWminutes = Math.floor(SWelapsedTime / (1000*60) % 60);
    let SWseconds = Math.floor(SWelapsedTime / 1000 % 60);
    let SWmiliseconds = Math.floor(SWelapsedTime % 1000/10);

    //now we pad it, after converting to string, so it's 08, not just 8
    SWhours = String(SWhours).padStart(2,0);
    SWminutes = String(SWminutes).padStart(2,0);
    SWseconds = String(SWseconds).padStart(2,0);
    SWmiliseconds = String(SWmiliseconds).padStart(2,0); //figyelj, hogy nem működött.toString.padStart-tal!!

    SWdisplay.textContent=`${SWhours}:${SWminutes}:${SWseconds}:${SWmiliseconds}`;
}

/*ES6 modules: modules are files, containing reusable code, that can be imported into js files. 
*/
// import{PI, EgetCircumference, EgetArea, getVolume} from './MathUtil.js'; //anything you want to import goes into the {}
// const Ecircumference = EgetCircumference(10);
// console.log(`${Ecircumference} cm`);

/* szinkron és aszinkron kód. 
szinkron sorról sorra executes, megvárja, mg előző kész, utána indtja a kövit
aszinkron nem feltétlen vár az előző végére, nem blokkol, hagyja futni a progit. 
Async is handled with callbacks, promises, async/await 
(általában i/o ops, network requests, fetching data)

setTimeout(callback, 3000) is one of many async methods
*/

/* error és error handling: object, that represent a problem
TypeError, ReferenceError, network errors, promise rejection, security errors. 

try{} = encloses code that can potentially cause an error
catch(error){console.error(error);} = catch and handle any thrown errors from try. good for debugging
finally{} = mindig lefut, általában takartunk vele, bezárunk fájlokat, release resources..stb. 
after catching error, továbbfut a program, nem szaktja meg az error a futást. 

You can create your own error messages too. 
if(divisor == 0){throw new Error("You can"t divide by 0);}
else if(isNan(divident) || isNaN(divisor)){throw new Error("Values must be a number");}
*/

//CALCULATOR PROGRAM
const Cdisplay = document.getElementById("Cdisplay");

function CappendToDisplay(input){       //append=hozzáadni
    Cdisplay.value += input;
}
function Ccalculate(){
    try{
    Cdisplay.value=eval(Cdisplay.value);
    }
    catch(error){
        Cdisplay.value="Error";
    }
}
function CclearDisplay(){
    Cdisplay.value="";
}

/* DOM  -  Document Object Model : 
Js object, that represents the page you see in your browser, and provides an API to interact with it. 
Web browser constructs the dom when loading html document, structures elements in a ~tree 
Js can access the dom to dinamically change content, structure and style of a web page
document.body.style.backgroundColor = "hsl(0,0%,15%)";

Element selectors: 
methods used to target and manipulate HTML elements. Allows one or multiple elements select from DOM
document.getElementById()               // element or null
        .getElementsClassName()         // html collection (similar to array, to change anything, you use indexes: fruits[0].style.Color = "yellow")
        .getElementsbyTagName()         // html collection (you can cycle through them with a for loop, but not with forEach)
        .querySelector()                // first matching element or null
        .querySelectorAll()             // nodelist (similar to collection, but static (don't update automatically in dom), has built-in methods)
We can typecast our html collection as an arra. Array.from(collectionName)          //ezzel már lehet.forEach
Tagname pl h4, li, stb. const h4Elements = document.getElementsBYTagName("h4");     // index segt itt is egyes elemek elérésében
let liElements = document,getElementsByTagName("li); 
for(let liElement of liElements){liElement.style.background = "lightgray";}
querySelector(".fruits") -> fruits class első elemét találja meg  ul-ek első child-ját közösen formázni jó majd
nodelist has built in forEach method. 

DOM navigation : navigating through the structure of an html document using Js
.firstElementChild
.lastElementChild
.nextElementSibling
.previousElementSibling
.parentElement
.children               //returns html collection
childElement pl az összes <li> egy <ul>-ben egyenként. 
const element = doucment.getElementById("fruits");
const firstChild = element.firstElementChild;        //fruits ul csoport első li-je lesz elmentve
const ulElements = document.queryySelectorAll("ul");
ulElements.forEach(ulElement=> {
                    const lastChild = ulElement.lastElementChild;
                    lastChild.style.backgroundColor = "yellow";   })
list elemek ul-en belül tesók: 
const element = document.getElementById("apple");
const nextSibling = element.nextElementSibling; 
nextSibling.style.backgroundColor = "yellow"; 
Ha utolsó tesó, és nincs kövi, nem történik semmi. 
Ha ul-t nézel, annak a tesója a kövi ul, hisz mindegyik a <body>-ban van. 
  */

//add and change html using Js . create element, add attributes/properties, append to dom
const newH1 = document.createElement("h1"); //create element
newH1.textContent = "I like pizza"; //add attribute
newH1.id="myH1";
newH1.style.color = "tomato";
newH1.style.textAlign = "center"; 
document.body.append(newH1); //add to dom. body utolsó gyereke lesz == végére kerül. Ha elejére: .prepend(element)
document.getElementById("box1").append(newH1); //beraktuk a dobozba. Nem 2x lesz az oldalon, egyet mozgatunk. 
//document.body.insertBefore(newElementYouWannaInsert, currentElementBeforeWhichYouWantToInsert);
//ha nincs id-je, akkor const boxes = document.querySelectorAll(".box"); document.body.instertBefore(newElement,boxes[3]); 
//mivel querysall ugye nodelistet ad vissza. 
//remove html element: 
document.getElementById("box1").removeChild(newH1); //vigyázz, ha előtte van valami .body.removeChild(newH1), nem működik. Nem hagyhatod benne a hibás kódot. 
//append,prepend, insertBefore, 
//const listItems = document.querySelectorAll("#fruits li"); //ha nincs a li-knek id-ja, csak az ol-nek. Utána index-szel hivatkozhatsz elemekre
//document.getElementById("fruits").insertBefore(newListItem,listItems[2]);

/* mouse events, event listener     click events, mouseover, mouseout. 
.addEventListener("event", callback);     //event is an object, by the web browser. Contains info about something that happened
*/ 
const eventListenerBox = document.getElementById("eventListenerBox");
const eventListenerBtn = document.getElementById("eventListenerBtn");

eventListenerBtn.addEventListener("click",changeColor); //you can use anonim or arrow function too
function changeColor(event){
        eventListenerBox.style.backgroundColor = "tomato"; //ha a gombbal akarjuk változtatni, akkor az event.target
        eventListenerBox.textContent="ouch :| ";            // helyett a változóját adjuk meg a doboznak
}
//mouseover is when you hover over something. An event can have more than 1 listener
eventListenerBtn.addEventListener("mouseover", event => {
        eventListenerBox.style.backgroundColor = "yellow";
        eventListenerBox.textContent="careful";});
//mouseout is when you leave an element 
eventListenerBtn.addEventListener("mouseout", event => {
        eventListenerBox.style.backgroundColor = "lightgreen";
        eventListenerBox.textContent="click me ^^";});
//ha eredetire szeretnéd visszaálltani, kell egy mouseout is. Also resets click 

/*key events: keydown(when you press down a key), keyup(when you let go of a key)*/
document.addEventListener("keydown",event=>{console.log(`Key down = ${event.key}`);});
document.addEventListener("keyup",event=>{console.log(`Key up = ${event.key}`);});
const keyEventListenerBox = document.getElementById("keyEventListenerBox");
const moveAmount = 10;
let x = 0; //horizontal movement
let y = 0; //vertical movement

document.addEventListener("keydown",event=>{
    if(event.key.startsWith("Arrow")){
        event.preventDefault(); //mozog a négyzet, ne scrolloljon a böngésző automatikusan neked
        switch(event.key){
            case "ArrowUp" : y-= moveAmount; break;
            case "ArrowDown": y+= moveAmount; break;
            case "ArrowLeft": x -= moveAmount; break;
            case "ArrowRight": x += moveAmount; break;
                         }
            keyEventListenerBox.style.top = `${y}px`
            keyEventListenerBox.style.left = `${x}px`
            }
    else{
        keyEventListenerBox.textContent=" :| "
        keyEventListenerBox.style.backgroundColor = "tomato";
    }
});
document.addEventListener("keyup",event=>{
        keyEventListenerBox.textContent=" press a button "
        keyEventListenerBox.style.backgroundColor = "white";
});

/* show/hide html elements
*/
const hideHtmlBtn = document.getElementById("hideHtmlBtn");
const hideHtmlImage = document.getElementById("hideHtmlImage");
hideHtmlBtn.addEventListener("click", event => {
                            if(hideHtmlImage.style.display==="none"){
                                hideHtmlImage.style.display = "block";
                                hideHtmlBtn.textContent = "Hide";
                            }
                            else{
                            hideHtmlImage.style.display = "none";
                            hideHtmlBtn.textContent="show";
                            }
})
//ha nem szeretnéd, hogy felugorjon a képernyő, a display helyett visibility-t álltunk
// "hidden" vs "visible"

/*nodelist: static collection of html elements. Similar to array, but no filter(),map() or reduce(). Van forEach()
won'T update automatically to reflect changes to dom
Can be created by  querySelectorAll(id/class/elementType)
add html/css properties forEach segtségével. Event listener ugyangy hozzáadható
 pl buttons.forEach(button=>{button.addEventListener("click"), event=>{event.target.style.backgroundColor = "tomato";}})
Same for mouseover és mouseout
creating and appending html element: create it first dpcument.createElement("button")-nal
megadod a textContent-et. newBtn.classList = "myBtns"; Utána a többi button Parentjéhez appendChild(newBtn)
Ezzel viszont bár dom-hoz hozzá lett adva, nodeList-hez nem. Mivel ugye static collection. We have to use 
querySelectorAll() again. 
Remove an element: buttons.forEach(button => {
                            button.addEventListener("click", event => {
                                    event.target.remove();})})
Aztán újra querySelectorAll(), hisz nem updatel...
                                    buttons = document. querySelectorAll(".myButtons");
 */

/*classList used to interact with element's list of classes(CSS). Allows you to make reusable classes for many elements
across your webpage. add() , remove() , toggle() , replace(oldClass, newClass) , contains("keresett") 
adding class to html button throguh js, dinamically:
const myButton = document.getElementById("myButton");
myButton.classList.add("className");
myButton.addEventListener("mouseover", event=>{
                            event.target.classList.add("hover");});  //ha nem a :hover-t szeretnéd használni
                            //megcsinálhatod event-tel is, .hover css classal. Utána mouseout-tal classList.remove("hover"); leszedi
//or just use classList.toggle() at both
//contains bool-t ad vissza. 
CSS classes can be reused this way through many pages. 
*/

//ROCK-PAPER-SCISSORS
const Rchoices = ["rock", "paper","scissors"];
const RplayerDisplay = document.getElementById("RplayerDisplay");
const RcomputerDisplay = document.getElementById("RcomputerDisplay");
const RresultDisplay = document.getElementById("RresultDisplay");
const RplayerScoreDisplay = document.getElementById("RplayerScoreDisplay");
const RcomputerScoreDisplay = document.getElementById("RcomputerScoreDisplay");
let playerScore = 0;
let computerScore = 0;

function RplayGame(playersChoice){
    const RcomputerChoice = Rchoices[Math.floor(Math.random()*3)];
    let result = "";

    if(playersChoice === RcomputerChoice){
        result = "It's a tie!";
    }
    else{
        switch(playersChoice){
            case "rock": result = (RcomputerChoice === "scissors") ? "you win!" : "you lost"; break;
            case "scissors": result = (RcomputerChoice === "paper") ? "you win!" : "you lost"; break;
            case "paper": result = (RcomputerChoice === "rock") ? "you win!" : "you lost"; break;
        }
    }
    RplayerDisplay.textContent = `Player: ${playersChoice}`;
    RcomputerDisplay.textContent = `Computer: ${RcomputerChoice}`;
    RresultDisplay.textContent = result;

    RresultDisplay.classList.remove("greenText","redText");

    switch(result){
        case "you win!": 
         RresultDisplay.classList.add("greenText"); 
         playerScore++; 
         RplayerScoreDisplay.textContent=playerScore;break;
        case "you lost":
             RresultDisplay.classList.add("redText");
             computerScore++;
             RcomputerScoreDisplay.textContent=computerScore;
             break;
    }
}

//&#10094 és &#10095 nyilacska unicode karakterek
//document.addEventListener("DOMContentLoaded", initializeSlider); -> azután töltse be a képeket, hogy a dom betöltött
//you can create your own animations for fading images in and out. 

//callback hell: nesting callbacks in callbacks until code becomes unreadable
// old pattern to handle async functions. Nowadays we use promises and async/await to avoid it

/* Promise: object that manages async operations. Wrap promise object around async code. 
"I promise to return a value"
PENDING until complete -> resolved or rejected
new Promise((resolve(),reject()) => {async code})   //resolve is a function, () is the argument we pass in
resolve és reject ()-ben, hogy mit adjon vissza. Ezt rjuk majd ki cl-el
*/
function walkCat(){
    return new Promise((resolve,reject)=>
        {setTimeout(()=>{
            const catWalked = true;
            if(catWalked){
                resolve("You walk the cat")}
            else{
                reject("You didn't walk the cat.")}
        },1500);})
}
function cleanKitchen(){
        return new Promise((resolve,reject)=>
        {setTimeout(()=>{
            const kitchenClean = true;
            if(kitchenClean){resolve("You clean the kitchen")}
            else{reject("You didn't clean the kitchen")}
        },2500);})

}
function takeTrash(){
        return new Promise((resolve,reject)=>
        {setTimeout(()=>{
            const trashOut = true;
            if(trashOut){resolve("You took out the trash")}
            else{reject("You didn't take out the trash")}
        },500);})
}

walkCat().then(value => console.log(value)); //you walk the cat, and nothing else. value is what promise returns. 
walkCat().then(value => {console.log(value); return cleanKitchen()})
         .then(value => {console.log(value); return takeTrash()})
         .then(value => {console.log(value); console.log("You finished all the chores")})
         .catch(error => console.error(error)); //ha valamelyik reject-el, kirja a passolt üzenetet reject-ből. 
//első reject-ig megy, ha chainelve vannak a promise-ok. 

/* Async/await: 
async makes a function return a promise, await makes an async function wait for a promise
async doesn't have resolve or reject. Everything after await is place in an event queue. 
a hosszú method chain helyett: 

async function doChores(){
    try{
     const walkCatResult = await walkCat(); console.log(walkCatResult); //await makes an async function wait for a promise to continue
     const cleanKitchenResult = await cleanKitchen(); console.log(cleanKitchenResult);
     const takeTrashResult = await takeTrash(); console.log(takeTrashResult);
     console.log("You finished all the chores");
    }  //mivel nincs reject arg sem, ezért kell ez. Ha rejectelne, kapjuk el, kezeljük le, különben hibát dob. 
    catch(error){
        console.error(error);
    }
                         }

doChores();
*/

/* JSON files: JavaScript Object Notation . Data-interchange format. One long string. 
mostly used for exchanging data between server and web application
usually as {"key":value, "key":value},{},{} objects  OR [value1,value2,value3] array
JSON.stringify(name) -> Js object to JSON string
const parsedData = JSON.parse(jsonFile) -> JSON string to Js object

fetch a json file: 
fetch("person.json").then(response => response.json()).then(value => value.forEach(value => console.log(value)))
.catch(error => console.log(error));
fetch is a function. 
As an argument, we can pass in relative/absolute filepath or url
fetch returns a promise. response.json also returns a promise. cl to check value. Akár egyesével, akár value.name
Végére .catch, ha valamiért nem tudjuk fetchelni. */

/* API: application programming interface. Standard for talking to a server/website
Kliens infót kér (vendég étteremben), konyha elkészti az eredményt(a szerver), a felszolgáló az API, aki
elviszi a kérést a konyhába, megvárja a processinget, és visszahozza neked az eredményt. Nem kell tudnod, hogyan fő a kaja, csak
azt, hogyan kell rendelni a menüről.  


fetch: fetch(urlOfResource, {method:"GET/POST/PUT/DELETE"})
function to make HTTP requests to fetch resources 
used for interacting with APIs, to retrieve and send data asynchronously over the web
Promise based
*/
// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response => {
//         if(!response.ok){  //if our response is not okay 
//             throw new Error("COuld not fetch resource");
//         }
//         return response.json();
//     })
//     .then(data => console.log(data)) //data amit response.json visszaad. Properties accessible btw
//     .catch(error => console.error(error));

async function fetchData(){
    try{
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if(!response.ok){
            throw new Error("COuldn't fetch");
        }
        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprite");

        imgElement.src = pokemonSprite;
        imgElement.style.display = "block";
    }
    catch(error){
        console.error(error);
    }
}
//that is so cool

//WEATHER APP
 //kellene hozzá api key eh
//document.querySelector(".weatherForm") első elemet adja vissza az osztályból 
//submit buttons refresh page when clicked, so we need the event.preventDefault();


//9-ES FELADAT
//JsDoc: Kommentelési mód, tudja más is, mit csinál egy-egy függvényed. 
/**
 * @param {number} a - az első szám ->a változók megadása
 * @param {number} b - a második szám
 * @returns {number} A két szám 9sszege ->az eredmény megadása
 */
function add(a,b){return a+b;}
//van még @async
// @returns {Prommise<string[]>} -> függvény egy Promise-t ad vissza, aminek eredménye egy string t9mb. 

/**
 * A függvény lekéri és feldolgozzi az API-ból érkező szavakat. 
 * @param nem kell, mivel nem paraméterként kapja az urlt, hanem közvetlenül a fetch-ben
 * @returns Promise<string[]> 
 */
async function processData(){
    try{
        const response = await fetch("https://api.siposm.hu/word?utm_source=chatgpt.com");
        if(!response.ok){
            throw new Error("Response isn't ok"); //azlrt nem kell else, mert a throw megszaktaná, és átugrana legközelebbi catch blokkba, ha response nem ok
        }
        const words = await response.json();
        console.log(words);
        const módostottWords = words.map((word)=>{
            if(word.startsWith('a')){word = word.toUpperCase();}
            else if(!(word.startsWith('a'))&& word.length>6){word = `_${word}_`}
            return word;})
        console.log(módostottWords);
        return módostottWords;
            
    }
    catch(error){
        console.log(error);
    }
}
/**
 * @returns Promise<string[]> módostottWords;
 */

//ugyanez then=()-nel:
/*
function processData(){
return fetch(url).then((response) => {if(!response.ok){throw new Error("Response isn't ok")}
                            const data = response.json();
                            return data})                            //továbbadja promise eredményét a .then-nek
          .then((data)=>
             {const módostottWords = data.map((word)=>{
                                        if(word.startsWith('a')){word = word.toUpperCase();}
                                        else if(!(word.startsWith('a'))&& word.length>6){word = `_${word}_`;}
                                        return word;});
             console.log(módostottWords); return módostottWords; //továbbadja a feldolgozott tömböt a promise lánc kövi elemének
                                }
                 ).catch((error)=>console.log("error"));
}
/azlrt kell a return a fetch elé, hogy a függvény hvója számára elérhető legyen a teljes promise lánc. /
Azért jó ez, mert gy később máshol tudunk processData().then(......) -el dolgozni, pl words elemszámot nézni
async/await automatikusan promise-t ad vissza. Visszaad. 
*/