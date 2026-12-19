const persona = {
name:'sergio',
age: 29,
key:'skater'

};


//aqwui se meten las propiedades de la desestruturacion para el objeto no es importante el orden 
const { age:skaterAge, key, name:skaterName } = persona;


interface Skater{
    name: string;
    age: number;
    key: string;
    //aqui el ? significa que es opcional 
    stance?:string
}


// ({ name, age, key, stance }:Skater) esto son las propts  y es una desestruturacion
const useContext = ({ name, age, key, stance }:Skater) => {



    return {
        keyName:key,
        user:{

            name,
            age
        },
        stance:{
            stance: stance,
        }
    }



}


//const context = useContext(persona)

//version una de desestructurar  const {stance,keyName, user:{name,age} } = useContext(persona)

//const {stance,keyName, user:{name,age} } = useContext(persona)

//version udos de desestructurar  const {stance,keyName, user } = useContext(persona)  creadno otra variable

const {stance,keyName, user } = useContext(persona)

const {name,age} = user ;

//console.log({ age, key, name })
console.log({stance,keyName, user})