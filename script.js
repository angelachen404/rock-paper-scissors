let playerScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random()*3);
    return choices[randomIndex];
}

function getWinner(player, computer) {
    if (player === computer) {return 'tie'};
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'win';
    }
    {return 'lose'};
}

function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    const outcome = getWinner(playerChoice, computerChoice);

    if (outcome === 'win') {
        playerScore++;
        document.getElementById('result').textContent = 'You picked ' + playerChoice + ', computer picked ' +
        computerChoice + ' - You win!';
    }   else if (outcome === 'lose') {
        computerScore++;
        document.getElementById('result').textContent = 'You picked ' + playerChoice + ', computer picked ' +
        computerChoice + ' - You lose!';
    }   else {
        document.getElementById('result').textContent = 'You both picked ' + playerChoice + " - It's a tie!";
    }
        document.getElementById('player-score').textContent = playerScore;
        document.getElementById('computer-score').textContent = computerScore;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById('player-score').textContent = '0';
    document.getElementById('computer-score').textContent = '0';
    document.getElementById('result').textContent = 'Make your first move!';
}