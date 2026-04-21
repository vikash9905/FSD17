// console.log('Hello World')      |
// console.log("Hello World")      |-------> Different type of output in js
// console.log(`Hello World`)      |

// console.log(2+2);
// console.log(2*2)
// console.log(2/2)
// console.log(164%5)

// console.time()      -------->  time complexity
// console.warn("Beware")
// const arr = [1,2,3,4,5]
// console.table(arr) 
// console.timeEnd()  ------> time complexity



//What is variable


// var a = 10;
// console.log(a)

// let b = 12;
// console.log(b)

// const c = 16;
// console.log(c)


// var x; // Declaration 
// var x = 10; //Initialization


// var a;
// var a = 10;
// var a = 20;
// console.log(a)


// const fname = 'Vikash'
// const lname = 'Vishwakarma'

// console.log('Vikash kumar')          //Static string --- changing not possible
// console.log(`${fname} ${lname}`)     //Dynamic string---- changing possible      (``) --- backtics or Template literals


// Datatypes -----



// Number
// String
// Boolean
// Null
// Undefined


// let a = '10'
// let b = 'false'
// console.log(a)
// console.log(typeof(a))
// console.log(typeof(b))



// Operators-------

// const c = 10;
// const d = 40;
// const sum = c+d
// const sub = c-d
// const mul = c*d
// const div = c/d
// const mod = c%d

// console.log(c+d)
// console.log(sum)
// console.log(sub)
// console.log(mul)
// console.log(div)
// console.log(mod)



//NaN-------

// const c = 10;
// const d = 'Vikash';
// console.log(c/d)
// const x = NaN
// console.log(typeof(x))


//Conditions----


// const x = 2;


// if(x == 3) {
//     console.log('True')
// }
// else{
//     console.log('False')
// }


// const num = 463;

// if(num % 2 == 0){
//     console.log('Even number')
// }else{
//     console.log('Odd number')
// }


// const age = 18.8;
// if(age >= 18){
//     console.log('Allowed')
// }else{
//     console.log('Not allowed')
// }




//Logical operator------

// AND(&&)
// OR(||)



// const x = 10
// const y = 12
// const z = 13
// const a = 15
// if( a == 16 && x == 10 || y == 12 && z == 12){      // code execution right to left & top to bottom
//     console.log('Allow')
// }else{
//     console.log('Not allow')
// }


// const x = 10
// const y = 12
// const z = 13

// if(x == 10 || y == 12 || z == 13){
//     console.log('Allow')
// }else{
//     console.log('Not allow')
// }


//Grade calculator---

// const marks = 70;

// if(marks >  90 && marks <= 100){
//     console.log('A+ grade')
// }else if(marks > 80 && marks <= 90){
//     console.log('A grade')
// }else if(marks > 70 && marks <= 80){
//     console.log('B+ grade')
// }else if(marks > 60 && marks <= 70){
//     console.log('B grade')
// }else{
//     console.log('Fail')
// }




// == or === ------->


// const x = 1;      // number
// const y = '1'    // string

// if(x == y){
//     console.log('Hello')
// }else{
//     console.log('Bye')
// }
// console.log(typeof(x))
// console.log(typeof(y))



// const x = 1;
// const y = '1'

// if(x === y){            // compare value as well as datatype---
//     console.log('Hello')
// }else{
//     console.log('Bye')
// }




// const x = 1         //""----> Empty string always return false
// const y = true        // ------> type coercion

// if(x == y){
//     console.log('Hello')
// }else{
//     console.log('Bye')
// }



// const x = 0
// const y = false

// if(x == y){
//     console.log('Hello')
// }else{
//     console.log('Bye')
// }


// const x = '' 
// const y = ""

// if(x == y){
//     console.log('Hello')
// }else{
//     console.log('Bye')
// }
// console.log(typeof(x))
// console.log(typeof(y))