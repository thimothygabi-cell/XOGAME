const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameRunning = true;

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", cellClicked);
});

restartBtn.addEventListener("click", restartGame);

function cellClicked() {
  const index = this.getAttribute("data-index");

  if(board[index] !== "" || !gameRunning){
    return;
  }

  board[index] = currentPlayer;
  this.textContent = currentPlayer;

  checkWinner();
}

function checkWinner() {
  let roundWon = false;

  for(let i = 0; i < winPatterns.length; i++){
    const [a,b,c] = winPatterns[i];

    if(
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ){
      roundWon = true;
      break;
    }
  }

  if(roundWon){
    statusText.textContent = `Player ${currentPlayer} Wins!`;
    gameRunning = false;
    return;
  }

  if(!board.includes("")){
    statusText.textContent = "Draw!";
    gameRunning = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer} Turn`;
}

function restartGame(){
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  gameRunning = true;

  statusText.textContent = "Player X Turn";

  cells.forEach(cell => {
    cell.textContent = "";
  });
}