const MAX_NUM = 10;
const MIN_NUM = 1;

function startSecretNumberGame() {
  const secretNum = Math.floor(
    Math.random() * (MAX_NUM - MIN_NUM + 1) + MIN_NUM,
  );
  //   console.log(secretNum);

  let userAttempts = 0;
  let userGuess = null;

  while (userGuess !== secretNum) {
    let userPrompt = prompt("Enter number betewwn 1 to 10");
    let userGuess = userPrompt ? userPrompt.toLowerCase() : "no";
    // console.log(userGuess);

    if (userGuess === "no") {
      alert("Game cancelled");
      break;
    }

    if (userGuess < MIN_NUM || userGuess > MAX_NUM) {
      alert("Invalid Range");
      continue;
    }

    userAttempts++;

    if (userGuess < secretNum) {
      alert("Too Low! Try again.");
    } else if (userGuess > secretNum) {
      alert("Too High! Try again.");
    } else {
      alert(`🎉 Congrats! You guessed the number in ${userAttempts} attempts.`);
      break;
    }
  }

  const playAgainPrompt = prompt("Do you want to play again? (yes/no)");
  const playAgain = playAgainPrompt
    ? playAgainPrompt.toLocaleLowerCase()
    : "no";
  if (playAgain === "yes") {
    startSecretNumberGame();
  } else {
    alert("Thanks for playing! See you next time.");
  }
}

startSecretNumberGame();
