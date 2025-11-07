// Refer to Task 4 in your Instructions to complete this task

for (let i = 1; i <= 105; i++) {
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
  console.log(conc || i);
  };