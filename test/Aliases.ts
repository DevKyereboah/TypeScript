type StringorNumber = string|number;
type objWithName = {name: string, uid: StringorNumber}
const logDetails = (uid: StringorNumber, item: string) =>{
    console.log(`${item} has a uid of ${uid}`);
}

const greetAgain = (user: objWithName) =>{
    console.log(`$user.name} says hello`);
}