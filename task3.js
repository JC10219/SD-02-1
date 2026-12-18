// Refer to Task 3 in your Instructions to complete this task

for (let i = 0; i < 1; i++) {
    console.log("This is Task Three!");
  };

  //LISTA DE NUMEROS DEL 1 AL 105 CON 3/FIZZ 5/BUZZ 3Y5 FIZZBUZZ

for (let i = 1; i <= 105; i++){
if (i % 3 === 0 && i % 5 === 0){
  console.log("FIZZBUZZ");
} else if (i % 3 === 0) {
  console.log("FIZZ");
} else if (i % 5 === 0) {
  console.log("BUZZ");
} else {
  console.log(i);
}
}