// molde de persona eso es una interfaz
interface Person{
    firstName: string;
    lastName: string;
    age: number;
    address: Address; // referencia a otra interfaz que es address
}

interface Address{
    postalCode: string;
    city: string;
}




//aqui ya se llama el molde de la interfaz
const spiderman : Person = {
    firstName: "Peter",
    lastName: "Parker",
    age: 22,
    address: {
        postalCode: '10002',
        city: 'New York'
    }
};

const ironman : Person ={
    firstName: "Tony",
    lastName: "Stark",
    age: 40,
    address:{
        postalCode: '10001',
        city:'New York'
    }
}



console.log(spiderman)
console.log(ironman)
