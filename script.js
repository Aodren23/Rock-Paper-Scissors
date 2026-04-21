function playGame() {
  humanScore = 0;
  computerScore = 0;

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
  // console.log(getComputerChoice());

  function getHumanChoice() {
    let hc = prompt("Please, enter your choice");
    return hc;
  }
  // console.log(getHumanChoice());

  function playRound(HumanChoice, ComputerChoice) {
    let winner;
    if (HumanChoice.toLowerCase() === ComputerChoice.toLowerCase()) {
      console.log("Draw");
    } else if (
      HumanChoice.toLowerCase() === "rock" &&
      ComputerChoice === "paper"
    ) {
      console.log("You lose! Paper beats rock");
      computerScore += 1;
    } else if (
      HumanChoice.toLowerCase() === "rock" &&
      ComputerChoice === "scissors"
    ) {
      console.log("You win! Rock beats scissors");
      // computerScore = computerScore + 1;
      humanScore += 1;
    } else if (
      HumanChoice.toLowerCase() === "paper" &&
      ComputerChoice === "rock"
    ) {
      console.log("You win! Paper beats rock");
      humanScore += 1;
    } else if (
      HumanChoice.toLowerCase() === "paper" &&
      ComputerChoice === "scissors"
    ) {
      console.log("You lose! Scissors beat paper");
      computerScore += 1;
    } else if (
      HumanChoice.toLowerCase() === "scissors" &&
      ComputerChoice === "rock"
    ) {
      console.log("You lose! Rock beats scissors");
      computerScore += 1;
    } else if (
      HumanChoice.toLowerCase() === "scissors" &&
      ComputerChoice === "paper"
    ) {
      console.log("You win! Scissors beat paper");
      humanScore += 1;
    }
    return console.log(humanScore + " / " + computerScore);
  }

  for (i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }
}

playGame();
if (humanScore > computerScore) {
  alert("You win!");
} else if (computerScore > humanScore) {
  alert("You loose!");
} else {
  alert("Draw!");
}
