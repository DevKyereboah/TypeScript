//explicit types
let character : string;
let age: number;
let isLoggedIn: boolean;

age = 30;
isLoggedIn = true;

//Arrays
let ninjas : string[] = []
//ninjas = ['yoshi', 'ken', 'chun-li'];
ninjas.push('yoshi');

//union types
let mixeds : (string|number|boolean)[] = [];
mixeds.push('hello');
mixeds.push(20);
mixeds.push(false);
console.log(mixeds);

let uid : string|number;
uid = 34;
uid = 'hello'

//objects
let ninjaOne : object;
ninjaOne = {name: 'yoshi', age: 25};

ninjaOne = [];

let ninjaTwo : {
    name: string,
    age : number,
    beltColor: string   
}
ninjaTwo = {name: 'ken', age: 30, beltColor: 'black'};  