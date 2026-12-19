
// aqui se le esta indicando qde que tipado es para que solo se use de ese tipo
function hola(name: string) : string {
return `Hola, ${name}!`;
}


const saludar = (name: string ): string => {

return `Hola, ${name}!`;

} 


const getUser = ()=>{
    
    return{
        uid: '',
        userName: ''
    }
}

const mensaje = hola("Renata guerra");

const mensaje2 = saludar("sergio");
const user = getUser();
user.uid = '123'
user.userName = 'sergio y renata'


console.log(mensaje)
console.log(mensaje2)
console.log(user.uid)
console.log(user.userName)
