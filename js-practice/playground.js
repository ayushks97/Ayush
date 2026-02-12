console.log('javascript playground ready')

//traditional function
function add(a,b){
    return a+b

}
console.log('add():',add(5,10))

//Arrow function (modern javascript function style)

const addArrow = (a,b)=>a+b
console.log ('addArrow():',addArrow(10,20))

//Arrow function with single argument 
const greeting = name =>'Namastey'+name
console.log(greeting('Rahul'))

//Arrow funbction with multiple greeting statements
const greet =(name) =>{
    let greeting ='welcome to playground.js,'
     return greeting + name


}
console.log(greet('Ayush'))

//create an Arrow function to grt the3 square of given argument


const square = (a)=>a*a
console.log('square():',square(10))

//Arrow function with formatted string and default parameter
const welcome =(name='guest') =>{
    let subject='mordern javascript'
    let str = `Welcome ${name} in playground.js to see the demonstration of ${subject}`
return str 
}
console.log(welcome('srivastava ji'))
console.log(welcome())// default parameter

//Arrow function with array
const numbers=[1,2,3,4,5]
console.log(`numbers: ${numbers}`)
console.log(`4th index of numbers: ${numbers[4]}`)

//double is another list
//inside map, we are passing arrow function 
// arrow funbction takes abn argument (n:elements of array in nu7mbers ), and perform doublingoperstion (n*n)
const quad = numbers.map(n=>n*4)
console.log(`quad: ${quad}`)
//this concept is called "callback functoin in js"
// when we pass pfunction as a parameterin another function
