// Functions
function translate(num){
    if(num ==1){
        return "Rock"
    }else if(num == 2){
        return "Paper"
    }else{
        return "Scissors"
    }
}

function getComputerChoice(){
 let randomNumber =  Math.floor(Math.random()*3)+1
 return randomNumber
}

function getUserChoice(){
    let userInput
    while(true){
userInput =  Number(prompt(`Choose:
1 = Rock
2= Paper
3 = Scissors`))
if (isNaN(userInput) || userInput>3 || userInput<1){
    console.log("No Valid Input")
}else{return userInput}
}

}

function playRound(computerChoice,userChoice){
if(computerChoice == userChoice){
    console.log(`Draw, both choose ${translate(userChoice)}`)
    return "draw"
}else if(computerChoice > userChoice){
   if(computerChoice-userChoice == 1){
       console.log(`You lose ${translate(computerChoice)} beats ${translate(userChoice)}`)
       return "computer"
    }else{
       console.log((`You win ${translate(userChoice)} beats ${translate(computerChoice)}`))
       return "user"
    }
}else{
    if(userChoice-computerChoice==1){
        console.log(`You win ${translate(userChoice)} beats ${translate(computerChoice)}`)
        return "user"
    }else{
        console.log(`You lose ${translate(computerChoice)} beats ${translate(userChoice)}`)
        return "computer"
    }
}
}
function showWinner(computerScore, userScore){
    if(computerScore > userScore){
alert(`You lose with ${userScore} to ${computerScore} points`)
    }else if(userScore > computerScore){
alert(`You win with ${userScore} to ${computerScore} points`)
    }else{
        alert(`Draw, both had ${userScore} points`)
    }
}

function playgame(){
let computerScore = 0;
let userScore = 0;
let roundWinner
console.log("RPS started")
for (let i = 0; i<5; i++){
let computerChoice = getComputerChoice();
let userChoice = getUserChoice();
console.log(`Computer had ${translate(computerChoice)}`)
console.log(`You had ${translate(userChoice)}`)
roundWinner = playRound(computerChoice,userChoice)
if (roundWinner== "computer"){
    computerScore++
}else if (roundWinner== "user"){
    userScore++
}
}
showWinner(computerScore,userScore)
}

// Execution

playgame()



