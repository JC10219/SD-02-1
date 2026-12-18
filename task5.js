// Refer to Task 5 in your Instructions to complete this task

for (let i = 0; i < 1; i++) {
    console.log("This is Task Five!");
  };

   //LISTA DE NUMEROS EL USUARIO DICE CUANTOS CON 3/FIZZ 5/BUZZ 7/WOOF 3Y5Y7 FIZZBUZZWOOF

let limite = Number(prompt("¿Hasta qué número quieres la lista?"));

for (let i = 1; i <= limite; i++) {
  if (i % 3 === 0 && i % 5 === 0 && i % 7 === 0) {
    console.log("FIZZBUZZWOOF");
  } else if (i % 3 === 0 && i % 5 === 0) {
    console.log("FIZZBUZZ");
  } else if (i % 3 === 0 && i % 7 === 0) {
    console.log("FIZZWOOF");
  } else if (i % 5 === 0 && i % 7 === 0) {
    console.log("BUZZWOOF");
  } else if (i % 3 === 0) {
    console.log("FIZZ");
  } else if (i % 5 === 0) {
    console.log("BUZZ");
  } else if (i % 7 === 0) {
    console.log("WOOF");
  } else {
    console.log(i);
  }
}