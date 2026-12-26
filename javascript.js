function getComputerChoice (){
    const ran = Math.random();

    if (ran < 1/3){
        return ("Rock")
    }
    else if (ran < 2/3){
        return ("Paper")
    }
    else if (ran < 1){
        return ("Scissors")
    }
}

function getHumenChoice (){
    return prompt("Choose Rock, Paper, or Scissors");
}
