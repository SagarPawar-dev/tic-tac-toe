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
    let players =[createPlayer("Player1", "X"), createPlayer("Player2", "O")];
    let activePlayer = players[0];
    let isGameOver = false;

    const checkWinner = function(){
        const board = gameBoard.getBoard();
        for(const comb of WINNING_COMBOS){
            const [a, b, c] = comb;
            if(board[a]!==""&& board[a]===board[b] && board[a]===board[c]){

                return board[a];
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
    }
    let getActivePlayer = ()=> activePlayer;
    let getPlayers = ()=> [...players];
    let getIsGameover = ()=> isGameOver;
    return{
        playTurn,
        resetGame,
        startGame,
        getActivePlayer,
        getPlayers,
        getIsGameover

    }
})();


