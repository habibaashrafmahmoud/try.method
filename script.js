/*
  Number Challenge
*/
let x = "100.56456";

console.log(isNaN(x)); // false  لي في ال string رجعلي => false

//ليه false رغم string ?
//  لان isNaN() مش بتسال هل المتغير string ?
//    هل القيمه لا يمكن تحويلها لرقم => string ينفع يتحول لرقم
//مثال: isNaN("100.8577")//false
//isNaN("hello")//true
//يعني falseمعناها الرقم صالح


// round()  &  toFixed()  ??????? 
//-----------------------
let a = 100;
let b = 2_00.5;
let c = 1e2;
let d = 2.4;

// Find Smallest Number In All Variables And Return Integer
console.log(Math.trunc(Math.min(a, b, c, d)));

// Use Variables a + d One Time To Get The Needed Output
console.log(Math.pow(a, Math.trunc(d))); // 10000

// Get Integer "2" From d Variable With 4 Methods
console.log(Math.floor(d));
console.log(Math.ceil(d) - 1);
console.log(Math.trunc(d));
console.log(parseInt(d));

// Use Variables b + d To Get This Valus
console.log((Math.floor(b) / Math.ceil(d)).toFixed(2)); // 66.67 => String
console.log(Math.round(Math.floor(b) / Math.ceil(d))); // 67 => Number

let name = "Bahaa Tarek Shaheen";

// Include This Method In Your Solution [slice, charAt]
console.log(name.slice(name.indexOf("T"), name.indexOf("T") + 5)); // Tarek

// 8 H
console.log("H".repeat(8)); // HHHHHHHH

// Return Array
console.log("Shaheen"); // ["Shahien"]
//-----------------------------------------------------------------------------------------