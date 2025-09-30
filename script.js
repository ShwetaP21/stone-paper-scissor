let userScoreMsg = document.querySelector(".user-score");
let cmpScoreMsg = document.querySelector(".computer-score");
let msg = document.querySelector(".msg");
let choices = document.querySelectorAll(".choice");

let userScore = 0;
let cmpScore = 0;

const computerChoice = () => {
  const cmpChoices = ["rock", "paper", "scissor"];
  return cmpChoices[Math.floor(Math.random() * 3)];
};

const showWinner = (userWin, userChoice, cmpChoice) => {
  if (userWin) {
    userScore++;
    userScoreMsg.innerText = userScore;
    msg.innerText = `Computer chose ${cmpChoice}. Yay! ${userChoice} beats ${cmpChoice}`;
    msg.style.backgroundColor = "green"
  } else {
    cmpScore++;
    cmpScoreMsg.innerText = cmpScore;
    msg.innerText = `Computer chose ${cmpChoice}. Oops! ${cmpChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red"
}
};

const drawGame = () => {
  msg.innerText = "It is Draw";
  msg.style.backgroundColor = "yellow"
};


const playGame = (userChoice) => {
  let cmpChoice = computerChoice();

  console.log(userChoice, cmpChoice);

  if (userChoice == cmpChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice == "rock") {
      userWin = cmpChoice == "scissor" ? true : false;
    } else if (userChoice == "scissor") {
      userWin = cmpChoice == "paper" ? true : false;
    } else {
      userWin = cmpChoice == "rock" ? true : false;
    }
    showWinner(userWin,userChoice,cmpChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let choiceId = choice.getAttribute("id");
    playGame(choiceId);
  });
});
