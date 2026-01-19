interface User{
    uid: string;
    username: string;
}


function greet(name:string) : string{
    return `Hola ${name}`
}

const greet2 = (name:string): string =>{
    return `Hola ${name}`
}
const greet3 = (name:string): string => `Hola ${name}`

const message = greet('Goku');
const message2 = greet2('Vegeta');
const message3 = greet3('Gohan');

console.log(message);
console.log(message2);
console.log(message3);

function getUser(): User{
    return {
        uid: 'ABC123',
        username: 'El_papi15156'
    }
}

const getUser2 =(): User =>{
    return {
        uid: 'ABC123',
        username: 'El_papi15156'
    }
}
const getUser3 =(): User =>({
    uid: 'ABC123',
    username: 'El_papi15156'
})

const user = getUser();
const user2 = getUser2();
const user3 = getUser3();
console.log(user);
console.log(user2);
console.log(user3);

const myNumbers = [1,2,3,4,5];

myNumbers.forEach( function (value){
    console.log(value);
});

myNumbers.forEach( (value) => console.log(value) );

myNumbers.forEach(console.log );