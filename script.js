console.log("hello world")
function getComputerChoice(){
	return Math.floor(Math.random()*3)
}
//console.log(getComputerChoice())
function getHumanChoice(){
	let rps=prompt("rock paper or scissor")
	if(rps=='1')
		return("rock")
	else if(rps=='2')
		return("paper")
	else if(rps=='3')
		return("scissor")
	else
		return(rps)

}

//console.log(getHumanChoice())
let humanScore=0
let computerScore=0

function playRound(humanChoice,computerChoice){
	console.log(humanChoice.toLowerCase())
	console.log(computerChoice)

	if(humanChoice.toLowerCase()=="rock"){
		console.log("inside rock")
		if(computerChoice==2){
			console.log("you lose")
			computerScore++
		}
		if(computerChoice==3){
			console.log("you win")
			humanScore++
		}
	}

	if(humanChoice.toLowerCase()=="paper"){
		if(computerChoice==3){
			console.log("you lose")
			computerScore++
		}
		if(computerChoice==1){
			console.log("you win")
			humanScore++
		}
	}
	
	if(humanChoice.toLowerCase()=="scissor"){
		if(computerChoice==1){
			console.log("you lose")
			computerScore++
		}
		if(computerChoice==2){
			console.log("you win")
			humanScore++
		}
	}
	
	
	
}

function playGame(){

	for(let x=0;x<5;x++){
		playRound(getHumanChoice(),getComputerChoice())
	}

}

playGame()

console.log("human",humanScore)
console.log("computer",computerScore)

if(humanScore>computerScore){
	console.log("human win")
}else{
	console.log("computer win")
}
