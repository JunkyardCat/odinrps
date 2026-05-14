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
	//console.log(humanChoice.toLowerCase())
	//console.log(computerChoice)
	if(humanScore<5 && computerScore<5)
	{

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
	console.log("h score",humanScore)
	console.log("c score",computerScore)
divHScore.textContent = humanScore
divCScore.textContent = computerScore
	}else{
	



if(humanScore>computerScore){
	console.log("human win")
	alert("game over the winner is human")
}else{
	console.log("computer win")
	alert("game over the winner is human")
}

	}	

if(humanScore==5 || computerScore==5){

if(humanScore>computerScore){
	alert("game over the winner is human")
}else{
	alert("game over the winner is human")
}

}
	

}

function playGame(){

	/*
	for(let x=0;x<5;x++){
		playRound(getHumanChoice(),getComputerChoice())
	}
	*/

	console.log("inside playgame")
	const button = document.getElementById("rock")

	button.addEventListener("click",function(event){
		event.preventDefault()
		//alert("rock was clicked")
		playRound("rock",getComputerChoice())
		
	}
	)

		const button2 = document.getElementById("paper")

	button2.addEventListener("click",function(event){
		event.preventDefault()
		//alert("paper was clicked")}
		playRound("paper",getComputerChoice())
	}
	)

		const button3 = document.getElementById("scissor")


	button3.addEventListener("click",function(event){
		event.preventDefault()
		//alert("scissor was clicked")}
		playRound("scissor",getComputerChoice())
	}
	)
	
	console.log("human:",humanScore)
	console.log("computer",computerScore)

}
/*
for(let i=0;i<5;i++){
	console.log("test")
playGame()
	console.log("test2")
}
*/
playGame()

console.log("human",humanScore)
console.log("computer",computerScore)

const div = document.querySelector("#scoring")
console.log(div)

const divHScore = document.createElement("div")
const divCScore = document.createElement("div")

divHScore.textContent = humanScore
divCScore.textContent = computerScore

div.appendChild(divHScore)
div.appendChild(divCScore)



if(humanScore>computerScore){
	console.log("human win")
}else{
	console.log("computer win")
}
