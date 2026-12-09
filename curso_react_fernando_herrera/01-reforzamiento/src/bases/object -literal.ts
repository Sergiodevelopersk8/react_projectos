const ironman = {
    firstName: "Tony",
    lastName: "Stark",
    age: 40,
    address:{
        postalCode: '10001',
        city:'New York'
    }

};



//operador spreed que es quien copia el arreglo lo destruye
//const spiderman = {...ironman};

//copia el objeto arreglo a profundidad
const spiderman = structuredClone(ironman)


spiderman.firstName = "Peter";
spiderman.lastName = "Peter";
spiderman.age = 22;
spiderman.address.city = 'Mexico City'


console.log(ironman, spiderman)
