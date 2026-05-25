function startRPSGame() {
  const userPrompt = prompt("Enter Rock🪨 Paper📃 Scissors✂️)");
  const userInput = userPrompt ? userPrompt.toLowerCase().trim() : "no";

  if (userInput === "no") {
    alert("Game cancelled");
    return;
  }

  let computerInput;
  let randomNum = Math.floor(Math.random() * 3) + 1;

  switch (randomNum) {
    case 1:
      computerInput = "rock";
      break;
    case 2:
      computerInput = "paper";
      break;
    case 3:
      computerInput = "scissors";
      break;
  }

  //   console.log("User entered", userInput);
  //   console.log("Computer generated", computerInput);

  if (
    (userInput === "rock" && computerInput === "scissors") ||
    (userInput === "paper" && computerInput === "rock") ||
    (userInput === "scissors" && computerInput === "paper")
  ) {
    // console.log("Yahoooo! User Won🎉");
    alert("Yahoooo! User Won🎉");
  } else if (userInput === computerInput) {
    console.log("The game is tie😂");
  } else if (
    (userInput === "rock" && computerInput === "paper") ||
    (userInput === "paper" && computerInput === "scissors") ||
    (userInput === "scissors" && computerInput === "rock")
  ) {
    // console.log("Ops! Computer Won👎");
    alert("Ops! Computer Won👎");
  } else {
    // console.log("Please enter valid input");
    alert("Please enter valid input");
  }

  const replayPrompt = prompt("Do you want to play again? (yes/no)");
  const isReplay = replayPrompt
    ? replayPrompt.toLocaleLowerCase().trim()
    : "no";

  if (isReplay === "yes") {
    startRPSGame();
  } else {
    alert("Thank you for playing, see you again🫡");
  }
}

startRPSGame();
