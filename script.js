function getComputerChoice() {
  let cc;
  let comp = Math.random();

  if (comp < 0.33) {
    cc = "rock";
  } else if (comp < 0.66) {
    cc = "paper";
  } else {
    cc = "scissors";
  }
  return cc;
}
console.log(getComputerChoice());
