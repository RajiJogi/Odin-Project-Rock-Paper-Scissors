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

var humenScore = 0;
var computerScore = 0;

console.log(playRound())

function playRound (){

    var humenChoice = getHumenChoice();
    const computerChoice = getComputerChoice();

    humenChoice = humenChoice.toLowerCase();
    
    if (humenChoice == computerChoice){
        return ("Tie!")
    }
    else if (humenChoice == "rock" && computerChoice == "scissors" || humenChoice == "paper" && computerChoice == "rock" ||humenChoice == "scissors" && computerChoice == "paper"){
        humenScore++
        console.log("Humen Score: "+ humenScore," Computer Score "+ computerScore)
        return ("Humen Win!")
    }
    else {
        computerScore++
        console.log("Humen Score: "+ humenScore," Computer Score "+ computerScore)
        return ("Computer Win!") 

    }
}