const prompt = require('prompt-sync')();
// Refer to Task 5 in your Instructions to complete this task
let resultados = [];

let nro = parseInt(prompt("Ingrese nro del 1 al 105: "))


if (isNaN(nro)) {
    console.log('Eso no es un numero!');
} else if (nro > 105 || nro <= 0 ){
  console.log('Eso no es un numero valido!');
} else {
      for (let i = 1; i <= nro; i++) {
    let conc = "";
    if(i % 3 === 0){
      conc += "Fizz"
    }
    if(i % 5 === 0){
      conc += "Buzz"
    }
    if(i % 7 === 0){
      conc += "Woof"
    }
    resultados.push(conc || i)
    };

}
console.log(resultados.join(`-`));
console.log(`Total de elementos guardados en el arreglo: `+resultados.length);