//let greet: Function;

//example 1
let greetAgains: (a: string, b: string)=> void;
greetAgains = (name:string, greeting: string)=>{
    console.log(`${name} says ${greeting}`)
}

//example 2
let calc: (a:number, b:number, c: string) =>number;
calc = (numOne:number, numTwo:number, action:string)=>{
    if(action === 'add'){
        return numOne +numTwo;
    }
    else{
        return numOne - numTwo;
    }
}
console.log(calc(10, 7, 'ad'))

//example 3
let logDetailss : (obj: {name:string, age:number})=>void;
type person = {name:string, age:number}
    logDetailss = (ninja: person)=>{
        console.log(`${ninja.name} is ${ninja.age} year old`)
}
 logDetailss({name:"sarah", age:30})