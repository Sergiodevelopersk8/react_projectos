
//con los dos puntos : se especifica que tipo de arreglo va a ser 
// ahorita sera de tipo numero que es lo mas recomendado un solo tipo de dato
// const myArray:number[] = [1, 2, 3, 4, 5]

// aqui le especificamos que se puede aceptar 
// numeros y strings 
 const myArray:(number|string)[] = [1, 2, 3, 4, 5]



const Arraycopia = [...myArray]

Arraycopia.push(6);
Arraycopia.push("hola mundo");

console.log(myArray)
console.log(Arraycopia)

