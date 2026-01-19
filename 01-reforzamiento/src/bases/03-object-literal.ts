interface Person{
    firstName: string;
    lastName: string;
    age : number;
    address?: Address;
}

interface Address{
    postalCode: string;
    city: string;
}

const ironman: Person = {
    firstName: 'tony',
    lastName: 'Stark',
    age: 25,
    address:{
        postalCode: '15080',
        city:'New York'
    }
}

const spiderman = {...ironman}; //operaddor spread, que clona el objeto, pero solo el primero nivel
// si queremos realizar una copia exacta ocupamos usar la siguiente funcion
const spiderman2 = structuredClone(ironman);
spiderman.firstName = 'Peter'
spiderman.lastName = 'Parker'
spiderman.age = 89
spiderman.address!.city = "Queens"


console.log(ironman, spiderman, spiderman2);

