
const charactersNames = ['Kitana',  'Ada wong', 'Clair Redfild', 'Lara Croft' ];

// aqui si importa el orden del arreglo las comas es parea saltar de posicion 
const [ ,,clair ] = charactersNames; // Kitana


console.log({  clair })


const returnsArrayFn = () => {

    //esto es un tipado estricto al usar as const
    return['abc',123] as const;
}


const [letras,numeros] = returnsArrayFn();


console.log(letras, numeros )