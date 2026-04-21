//ARRAY------->



// const fruits = ['Apple', 'Banana', 'Kiwi', 'Orange', 'Mango']
// //console.log(typeof(fruits))
// //console.table(fruits)
// // console.log(fruits[3])
// //console.log(fruits[10])

// //we have no requirement of define datatypes in js---->
// // Js follow dynamic memory allocation---

// const arr = ['Vikash', 20, true, null, undefined, NaN]
// console.log(arr)
// console.log(arr.length)




//Loop------>


// const arr = ['Apple', 'Banana', 'Kiwi', 'Orange', 'Mango']

// for(let i=0; i<arr.length; i++){
//     console.log(arr[i])
// }

// const arr = [1,2,3,4,5,6,7,8,9]

// for(let i=0; i<arr.length; i++){
//     console.log(arr[i]*arr[i])
// }


// const arr = [1,4,9,16,25,36,49,64,81]

// for(let i=0; i<arr.length; i++){
//     console.log(Math.sqrt(arr[i]))
// }

//How to generate OTP-----

// console.log(Math.floor(Math.random() * 900000))



// const arr = ['apple', 'ball', 'cat', 'dog']
// for(let i=arr.length-1; i>=0; i--){
//     console.log(arr[i])
//  }


// const arr = [10,20,30,40]
//  for(let i=0; i<arr.length; i++){
//      console.log(arr[i]/5)
//  }


// for in loop-----

// const arr = [10,20,30,40]    //  for in loop only traverse in forward direction & it find out value and index both
//  for(let i in arr){         // in for in loop type of i is always string
//      console.log(arr[i]/5)
//  }


// for of loop------

// const arr = [10,20,30,40]  //  for of loop only find out the value of arr
//  for(let i of arr){
//      console.log(i/5)
//  }


// for each loop-----

// let arr = [1,2,3,4,5,6,7,8,9,10]

// arr.forEach((a, i) => {          // we have to pass any other parameter to find out the index of the arr
//     console.log(typeof(i,a))
// })



// let arr = [1,2,3,4,5,6,7,8,9,10]

// arr.forEach((a, i) => {
//     // console.log(i,':',a)
//     console.log(`${i}:${a}`)
// })




//Object-------


// let arr = [1,2,3,4,5,6,7,8,9,10]
// let obj = {id:1, name:'Vikash', age:20, isActive: true}
// console.log(typeof(arr))                        //   type of----of array & object is object
// console.log(typeof(obj))                        //   both behaves like object because they have their key & value we cannot change


// let arr1 = [1,2,3,4,5,6,7,8,9,10]
// for(let i in arr1){
//     console.log(`${i}:${arr1[i]}`)
// }


// let obj = {id:1, name:'Vikash', age:20, isActive: true}
// for(let i in obj){                                        //for iteration in object only for in loop is used
//     console.log(i)                                       // only in for in loop type of i is string because it iterate in key
// }


//prompt------

// const num1 = parseInt(prompt('Enter value 1: '))
// const num2 = parseInt(prompt('Enter value 2: '))
//console.log(num1+num2)


// console.log(true+false)
// console.log([] == [])                   //Time cohesion
// console.log([] != [])



// const a = [1,2,3];
// const b = [1,2,3];
// if(a===b){
//     console.log('true')                // In array it compare memory address of the array so it return false
// }else{
//     console.log('false')
// }



// const str = 'Bhopal'
// for(let i=0; i<str.length; i++){
//     console.log(str[i])
// }


//String methods-----

// let arr = [1,2,3,4,5]
// let str = 'Bhopal'
// const str1 = 'MP'

// console.log(str.at(4))          //sky value of index 4
// console.log(str.charCodeAt(4))   // which char exist at index 4
// console.log(str.concat(str1))     // add string
// console.log(str.endsWith('l' , 2))  //at index 2 lis is exits or not 
// console.log(str.includes('s'))    // s is exist in string or not
// console.log(str.toUpperCase(str1))  // convert str into uppercase




// let num = 12345678;
// let res = num.toString()             // for iteration in number firsty we convert number into string
// for(let i=0; i<res.length; i++){
//     console.log(res[i])
// }



// let num = 12345678;
// let res = num.toString()
// for(let i=res.length-1; i>=0; i--){
//     console.log(res[i])
// }



// const a = true
// if(a){
//     console.log('Hello')
// }else{
//     console.log('Byy')
// }



// let num = '12345678';
// const data = Number(2)
// console.log(typeof data)

// let num = '12345678';
// const data = Number('2')
// console.log(typeof data)


// let num = '12345678';
// const data = Number(Infinity)
// console.log(typeof data)


// let num = '12345678';
// const data = Number('vikash')
// console.log(typeof data)


//MATH Method ----