const resultDisplay = document.querySelector(".result");
const humanScore = document.querySelector("#human-score");
const machineScore = document.querySelector("#machine-score");

let humanPoints = 0;
let machinePoints = 0;

// ENUMS

// humanPoints --> Camel Case
//GAME_OPTIONS --> Snake Case

const GAME_OPTIONS = {
  ROCK: "rock",
  PAPER: "paper",
  SCISSORS: "scissors",
};

const playGame = (userChoice) => {
  plaTheGame(userChoice, machinePlay());
};

const machinePlay = () => {
  const choices = [
    GAME_OPTIONS.ROCK,
    GAME_OPTIONS.PAPER,
    GAME_OPTIONS.SCISSORS,
  ];
  const randomChoice = Math.floor(Math.random() * 3);

  console.log(randomChoice);
  return choices[randomChoice];
};

const plaTheGame = (human, machine) => {
  console.log("Humano: " + human + "Maquina: " + machine);

  if (human === machine) {
    resultDisplay.innerHTML = "Empate!";
  } else if (
    (human === GAME_OPTIONS.ROCK && machine === GAME_OPTIONS.SCISSORS) ||
    (human === GAME_OPTIONS.PAPER && machine === GAME_OPTIONS.ROCK) ||
    (human === GAME_OPTIONS.SCISSORS && machine === GAME_OPTIONS.PAPER)
  ) {
    humanPoints++;
    humanScore.innerHTML = humanPoints;
    resultDisplay.innerHTML = "🎉 VOCÊ VENCEU 🎉!";
  } else {
    machinePoints++;
    machineScore.innerHTML = machinePoints;
    resultDisplay.innerHTML = "🤖 A MÁQUINA VENCEU 🤖";
  }
};
function checkWinner() {
  if (yourScore === 5) {
    result.textContent = "🎉 VOCÊ VENCEU O JOGO! 🎉";
    resetGame();
  } else if (compScore === 5) {
    result.textContent = "🤖 A MÁQUINA VENCEU O JOGO! 🤖";
    resetGame();
  }
}
