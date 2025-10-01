let userS = 0;
let compS = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

let userPara = document.querySelector("#user-s");
let compPara = document.querySelector("#comp-s");

const genCompChoice = ()=>{
    const options = ["rock", "paper", "scissors"];
    let index = Math.floor(Math.random() * 3);
    return options[index];
}

const gameDraw = ()=>{
    msg.innerText = "Game was draw! Play again";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, compChoice) =>{
    if (userWin) {
        userS++;
        userPara.innerText = userS;
        msg.innerText = `You Won! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compS++;
        compPara.innerText = compS;
        msg.innerText = `Computer Won! Computer ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice)=>{
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        gameDraw();
    }
    else{
        let userWin = true;
        if (userChoice === "rock") {
            //paper, scissor
            userWin == compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper") {
            //rock, scissors
            userWin == compChoice === "scissors" ? false : true;
        }
        else{
            //rock, paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) =>{
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
        
    })
})