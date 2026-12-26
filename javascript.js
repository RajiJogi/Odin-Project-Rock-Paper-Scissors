var humenScore = 0;
var computerScore = 0;

playGame()

function getComputerChoice (){
    const ran = Math.random();

    if (ran < 1/3){
        return ("rock")
    }
    else if (ran < 2/3){
        return ("paper")
    }
    else if (ran < 1){
        return ("scissors")
    }
}

function getHumenChoice (){
    return prompt("Choose Rock, Paper, or Scissors");
}


function playRound (){

    var humenChoice = getHumenChoice();
    const computerChoice = getComputerChoice();

    humenChoice = humenChoice.toLowerCase();
    
    if (humenChoice == computerChoice){
        return ("Tie!")
    }
    else if (humenChoice == "rock" && computerChoice == "scissors" || humenChoice == "paper" && computerChoice == "rock" ||humenChoice == "scissors" && computerChoice == "paper"){
        humenScore++
        return ("Humen won this round!")
    }
    else {
        computerScore++
        return ("Computer won this round!") 

    }
}

function playGame() {
    for (i = 0 ; i < 6 ; i++){
        console.log(playRound())
        console.log("Humen Score: "+ humenScore," Computer Score "+ computerScore)
    }
    if (humenScore > computerScore){
        console.log("Human Won!")
    }
    else {
        console.log("Computer Won!")
    }
}