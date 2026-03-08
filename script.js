// ===============================
// SECTION 1 – IF / IF ELSE
// ===============================

// 1
let num = 15;

if(num > 10){
console.log("Number is big");
}

// 2
let age = 20;

if(age >= 18){
console.log("Eligible to vote");
}else{
console.log("Not eligible to vote");
}

// 3
let temperature = 32;

if(temperature > 30){
console.log("Hot");
}else{
console.log("Cool");
}

// 4
let number = -5;

if(number >= 0){
console.log("Positive number");
}else{
console.log("Negative number");
}

// 5
let checkNum = 8;

if(checkNum % 2 === 0){
console.log("Even number");
}else{
console.log("Odd number");
}

// ===============================
// SECTION 2 – ELSE IF
// ===============================

// 1
let marks = 85;

if(marks >= 90){
console.log("Grade A");
}
else if(marks >= 70){
console.log("Grade B");
}
else if(marks >= 50){
console.log("Grade C");
}
else{
console.log("Fail");
}

// 2
let hour = 14;

if(hour < 12){
console.log("Good Morning");
}
else if(hour < 17){
console.log("Good Afternoon");
}
else if(hour < 21){
console.log("Good Evening");
}
else{
console.log("Good Night");
}

// 3
let value = 0;

if(value > 0){
console.log("Positive");
}
else if(value < 0){
console.log("Negative");
}
else{
console.log("Zero");
}

// 4
let score = 75;

if(score >= 100){
console.log("Winner");
}
else if(score >= 50){
console.log("Good");
}
else{
console.log("Try again");
}

// 5 Largest among 3 numbers
let a = 10;
let b = 25;
let c = 15;

if(a > b && a > c){
console.log("A is largest");
}
else if(b > a && b > c){
console.log("B is largest");
}
else{
console.log("C is largest");
}

// ===============================
// SECTION 3 – SWITCH
// ===============================

// 1 Day name
let day = 1;

switch(day){
case 1:
console.log("Monday");
break;
case 2:
console.log("Tuesday");
break;
case 3:
console.log("Wednesday");
break;
case 4:
console.log("Thursday");
break;
case 5:
console.log("Friday");
break;
default:
console.log("Weekend");
}

// 2 Traffic light
let trafficLight = "Red";

switch(trafficLight){
case "Red":
console.log("Stop");
break;
case "Yellow":
console.log("Ready");
break;
case "Green":
console.log("Go");
break;
}

// 3 Month season
let month = "December";

switch(month){
case "December":
case "January":
case "February":
console.log("Winter Season");
break;

```
case "March":
case "April":
case "May":
    console.log("Summer Season");
    break;

default:
    console.log("Rainy Season");
```

}

// 4 Role
let role = "Admin";

switch(role){
case "Admin":
console.log("Welcome Admin");
break;

```
case "User":
    console.log("Welcome User");
    break;

default:
    console.log("Welcome Guest");
```

}

// 5 Grade performance
let grade = "A";

switch(grade){
case "A":
console.log("Excellent performance");
break;

```
case "B":
    console.log("Good performance");
    break;

default:
    console.log("Needs improvement");
```

}

// ===============================
// SECTION 4 – FOR LOOP
// ===============================

// 1
for(let i=1;i<=10;i++){
console.log(i);
}

// 2
for(let i=10;i>=1;i--){
console.log(i);
}

// 3 Even numbers
for(let i=1;i<=20;i++){
if(i%2===0){
console.log(i);
}
}

// 4 Odd numbers
for(let i=1;i<=20;i++){
if(i%2!==0){
console.log(i);
}
}

// 5 Multiplication table of 5
for(let i=1;i<=10;i++){
console.log("5 x " + i + " = " + (5*i));
}

// ===============================
// SECTION 5 – WHILE LOOP
// ===============================

// 1
let i=1;

while(i<=5){
console.log(i);
i++;
}

// 2
let j=5;

while(j>=1){
console.log(j);
j--;
}

// 3 Even numbers
let k=1;

while(k<=10){
if(k%2===0){
console.log(k);
}
k++;
}

// 4 Sum 1–10
let sum=0;
let n=1;

while(n<=10){
sum = sum + n;
n++;
}

console.log("Sum is " + sum);

// 5 Squares
let sq=1;

while(sq<=5){
console.log(sq*sq);
sq++;
}

// ===============================
// SECTION 6 – DO WHILE
// ===============================

// 1
let d=1;

do{
console.log(d);
d++;
}
while(d<=5);

// 2
let e=5;

do{
console.log(e);
e--;
}
while(e>=1);

// 3 Multiples of 3
let m=3;

do{
console.log(m);
m = m + 3;
}
while(m<=30);

// 4 Divisible by 4
let x=1;

do{
if(x%4===0){
console.log(x);
}
x++;
}
while(x<=20);

// 5 Until 10
let y=1;

do{
console.log(y);
y++;
}
while(y<=10);

// ===============================
// SECTION 7 – FOR OF
// ===============================

// 1
let text="javascript";

for(let char of text){
console.log(char);
}

// 2
let fruits=["apple","banana","orange"];

for(let fruit of fruits){
console.log(fruit);
}

// 3 Count characters
let count=0;

for(let ch of text){
count++;
}

console.log("Total characters: "+count);

// 4 Print vowels
let word="javascript";

for(let letter of word){
if("aeiou".includes(letter)){
console.log(letter);
}
}

// 5 Sum of array
let numbers=[10,20,30];
let total=0;

for(let num1 of numbers){
total = total + num1;
}

console.log("Sum: "+total);

// ===============================
// SECTION 8 – FOR IN
// ===============================

let student={
name:"Kevin",
age:22,
department:"CSE"
};

// 1 Print values
for(let key in student){
console.log(student[key]);
}

// 2 Print keys
for(let key in student){
console.log(key);
}

// 3 Key + value
for(let key in student){
console.log(key + " : " + student[key]);
}

// ===============================
// SECTION 9 – FUNCTIONS
// ===============================

// 1 Add function
function add(a,b){
return a+b;
}

console.log(add(5,10));

// 2 Square function
function square(num){
return num*num;
}

console.log(square(6));