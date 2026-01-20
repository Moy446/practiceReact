interface Hero{
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const person = {
    name: 'Steve',
    age: 32,
    key: 'minecraft',
}
console.log(person);
const {name:iromanName,age,key} = person;
console.log({iromanName,age,key});

const useContext = ({key,name,age,rank}:Hero )=>{
    return{
        keyName:key,
        user:{
            name,
            age
        },
        rank: rank
    }
}
const {rank="sin rango", keyName, user, /*user:{name}*/ } = useContext(person);
const {name} = user

console.log({rank,keyName,name,age});


