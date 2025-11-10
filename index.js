let userScore=0;
let compScore=0;

let userScorePara=document.getElementById("user-score");
let compScorePara=document.getElementById("comp-score");

const choices=document.querySelectorAll(".choice");
let msg=document.getElementById("msg");

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        //userChoice (track user click on which option)
        const userChoice=choice.getAttribute("id");
playGame(userChoice);
    });
});

const playGame = (userChoice) => {
  console.log(`User choice = ${userChoice}`);
  const compChoice = generateCompChoice();
  console.log(`Comp choice = ${compChoice}`);

  // Check draw
  if (userChoice === compChoice) {
    drawGame();
    return;
  }

  let userWin = false;

  if (userChoice === "rock") {
    userWin = compChoice === "scissors"; // rock beats scissors
  } else if (userChoice === "paper") {
    userWin = compChoice === "rock"; // paper beats rock
  } else if (userChoice === "scissors") {
    userWin = compChoice === "paper"; // scissors beats paper
  }

  showWinner(userWin, userChoice, compChoice);

};


const generateCompChoice=()=>{
    let options=["rock","paper","scissors"];
    //in js we dont have direct way to generate random number from string
    //This Math.random function generate number from 0 to 1
    //Here since we're trying to access arry index from 0 to 2, we can multiply Math.random with 3
    //Math.random()*3 it will give values in decimal as well so to remove that we need to use it as:
    const randInd=Math.floor(Math.random()*3);
    return options[randInd];
}
const drawGame=()=>{
console.log("Game was Draw");
msg.innerText="Graw Draw";
msg.style.backgroundColor="rgb(0, 8, 37)";
};
const showWinner=(userWin, userChoice, compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
msg.innerText=`Congrats, You Win! Your ${userChoice} beats ${compChoice}`;
msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
msg.innerText=`Oops, You Loss! Your ${compChoice} beats ${userChoice}`;
msg.style.backgroundColor="red";
    }
};





