const characterNames =['Goku', 'Vegeta', 'Trunks'];
// es necesario agregar comas ya que se esta omitiendo valores
const [, , p3] = characterNames;
console.log({p3})

const returnArrayFn =  () =>{
    return ['ABC', 123] as const;
}
const [letters, number] = returnArrayFn();
console.log(number) 