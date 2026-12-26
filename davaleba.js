//დავალება 1
const mode = "dark";
let bgColor = '';
if (mode === "dark") {
    bgColor = "bg-dark";
}
console.log(bgColor);

//დავალება 2
const discount = 10;
let displayText = "ფასდაკლება";

if (discount >= 10) {
    displayText = `დღის შეთავაზება ფასდაკლება ${discount}%`;
} else if (discount < 10) {
    displayText = `ფასდაკლება ${discount}%`;
}
console.log(displayText);

//დავალება 3
const myTimeIs = 6;
let displayTimeText = '';
if (myTimeIs < 10) {
    displayTimeText = "დილა მშვიდობის";
} else if (10 <= myTimeIs && myTimeIs <= 14) {
    displayTimeText = "შუადღე მშვიდობის";
} else if (15 <= myTimeIs && myTimeIs <= 20) {
    displayTimeText = "საღამო მშვიდობის";
}
console.log(displayTimeText);

//დავალება 4
let myAge = 18;
let greetText = '';
if (myAge >= 18 ? greetText = "თქვენ გაქვთ ამ გვერდის ნახვის უფლება" : "ამ გვერდზე წვდომა შეზღუდულია");
console.log(greetText);

//დავალება 5
let lang;
let transText = '';
switch (lang) {
    case 'ka':
        console.log('გამარჯობა!');
        break;
    case 'en':
        console.log('Hello!');
        break;
    case 'es':
        console.log('Hola!');
        break;
    case 'gr':
        console.log('Geia Sou!');
        break;
    default:
        console.log('გამარჯობა!');
        break;
}