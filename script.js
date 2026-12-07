function createPlayer(name, marker, isBot = false){
    let wins = 0;
    const getName  = function(){
        return name;
    };
    const getMarker = function(){
        return marker;
    };
    const isComputer = function(){
        return isBot;
    };
    const addWin = function(){
        wins++;
    }
    const  getWins = function(){
        return wins;
    };

    return{
        getName,
        getMarker,
        isComputer,
        addWin,
        getWins
    }
};

const gameBoard = (()=>{
    const board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = function(){
        return [...board];
    }
    const placeMark = function (index,marker){
        if(Number.isInteger(index) && index>=0 && index<=8 && board[index] ===""){
            board[index]=marker;
            return true;
        }
        else{
            console.log("spot already taken");
                return false;
        }
        
    }
    const getEmptyIndices = function(){
        let emptyIndices = [];
        for( let i =0; i<board.length;i++){
            if(board[i]===""){
                emptyIndices.push(i);
            }
        }
        return emptyIndices;
    };
    const reset = function(){
        board.fill("");
    }

    return {
        getBoard,
        placeMark,
        getEmptyIndices,
        reset
    };
})();

const gameController = (()=>{
    const WINNING_COMBOS = [[0, 1, 2], [3, 4, 5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
    let players =[createPlayer("Player 1", "X"), createPlayer("Player 2", "O")];
    let activePlayer = players[0];
    let isGameOver = false;
    let winningcombo = null;

    const checkWinner = function(){
        const board = gameBoard.getBoard();
        for(const comb of WINNING_COMBOS){
            const [a, b, c] = comb;
            if(board[a]!==""&& board[a]===board[b] && board[a]===board[c]){

                return comb;
            }
            
        }
        return null;
    }
    const checkTie = function(){
        const board = gameBoard.getBoard();
        if(board.every(cell=> cell!=="") && !checkWinner()){
            return true;
        }
        else{
            return false;
        }
    }
    const switchTurn = function(){
        if(activePlayer===players[0]){
            activePlayer =players[1];
        }
        else{
            activePlayer=players[0];
        }
       
    }

    const playTurn = function(index){
        if(isGameOver===true){
            console.log("Game Over! reset to play again");
            return;
        }
        const placed = gameBoard.placeMark(index, activePlayer.getMarker());
        if(placed === false){
            return;
        }
        const winner = checkWinner();
        if(winner!== null){
            winningcombo = winner;
            activePlayer.addWin();
            isGameOver= true;
            console.log(`${activePlayer.getName()} wins! Wins: ${activePlayer.getWins()}`);
        }
        else if(checkTie() === true){
            isGameOver = true;
            console.log("It's a tie!");
            return;
        }
        else{
            switchTurn();
            console.log(gameBoard.getBoard());
        }
    }
    const startGame = function(name1="Player 1", name2 = "Player 2"){
        players = [createPlayer(name1,"X"), createPlayer(name2, "O")];
        resetGame();
    }
    const resetGame = function(){
        gameBoard.reset();
        activePlayer=players[0];
        isGameOver=false;
        winningcombo=null;
    }
    let getActivePlayer = ()=> activePlayer;
    let getPlayers = ()=> [...players];
    let getIsGameover = ()=> isGameOver;
    let getWinningCombo = ()=> winningcombo;
    return{
        playTurn,
        resetGame,
        startGame,
        getActivePlayer,
        getPlayers,
        getIsGameover,
        getWinningCombo

    }
})();

const displayController = (() => {
    const boardScreen = document.querySelector(".board");
    const boxes = document.querySelectorAll(".box");
    const statusText = document.getElementById("status-text");
    const p1Score = document.getElementById("p1-score");
    const p2Score = document.getElementById("p2-score");
    const player1Box = document.getElementById("player1-box");
    const player2Box = document.getElementById("player2-box");
    const resetBtn = document.getElementById("reset-game");
    const newGameBtn = document.getElementById("new-game");
    

    const render = function(){
        const board = gameBoard.getBoard();
        const wincombo = gameController.getWinningCombo();
        boxes.forEach((box, i) =>{
            box.textContent =board[i];
            box.classList.remove("x","o","win");
            
            if(board [i]=== "X"){
                box.classList.add("x");
            }
            else if(board[i]==="O"){
                box.classList.add("o");
            }

            if(wincombo && wincombo.includes(i)){
                box.classList.add("win");
            }
            box.disabled = board[i]!=="" || gameController.getIsGameover();
        });
        const Players = gameController.getPlayers();
        p1Score.textContent = Players[0].getWins();

        p2Score.textContent = Players[1].getWins();

        const activePlayer = gameController.getActivePlayer();
        player1Box.classList.toggle("active",!gameController.getIsGameover() && activePlayer.getMarker() === "X");
        
        player2Box.classList.toggle("active",!gameController.getIsGameover() && activePlayer.getMarker() === "O");



        if(wincombo){
            statusText.textContent = `${activePlayer.getName()} wins!`
        }
        else if(gameController.getIsGameover()){
            statusText.textContent = "It's a Tie!";
        }
        else{
            statusText.textContent = `${activePlayer.getName()}'s turn (${activePlayer.getMarker()})`
        }
        resetBtn.textContent = gameController.getIsGameover() ? "Play Again" : "Restart Round";

    }

    boardScreen.addEventListener("click", e => {
        const clickedBox = e.target.closest(".box");
        if(!clickedBox){
            return;
        }
        const index = Number(clickedBox.dataset.index);
        gameController.playTurn(index);
        render();
    })

    resetBtn.addEventListener("click", ()=>{
        gameController.resetGame();
        render();
    });

    newGameBtn.addEventListener("click", ()=>{
        gameController.startGame();
        render();
    });

    render();

})();



