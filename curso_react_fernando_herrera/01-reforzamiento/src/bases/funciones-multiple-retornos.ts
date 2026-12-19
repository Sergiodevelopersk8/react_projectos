
// aqui se le esta indicando qde que tipado es para que solo se use de ese tipo
function hola(name: string) : string {
return `Hola, ${name}!`;
}

// retorno de la funcion de con un solo parametro se borra el bloque de llaves y el return 
const saludar = (name: string ): string => `Hola, ${name}!`;
 

interface User{
            uid: string,
        userName: string
}


function getUser2  () : User {

return{
    uid: '',
        userName: ''
}

}

const getUser = () => ( {
        
        uid: '',
        userName: ''
    
} )

const mensaje = hola("Renata guerra");

const mensaje2 = saludar("sergio");
const user = getUser();
user.uid = '123'
user.userName = 'sergio y renata'



const numeros = [1, 2, 3, 4, 5];


// funcion anonima llamado en un bucle

/*
numeros.forEach(function(value){
    console.log(value);    
});

*/

// funcion de flecha con el foreach

/* 
numeros.forEach((value) => { 
    console.log(value);
})
*/



// mas simplificado
numeros.forEach(console.log);






console.log(mensaje)
console.log(mensaje2)
console.log(user.uid)
console.log(user.userName)
