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
    let vsBot = false;
    let difficulty="easy";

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
        const player2 = vsBot
        ? createPlayer("Bot", "O", true)
        : createPlayer(name2, "O");
        players = [createPlayer(name1,"X"), player2];
        resetGame();
    }
    const resetGame = function(){
        gameBoard.reset();
        activePlayer=players[0];
        isGameOver=false;
        winningcombo=null;
    }

    const setMode = function(botMode){
        if (vsBot === botMode) return;
        vsBot = botMode;
        startGame();
    }

    const setDifficulty = function(level){
        if (difficulty === level) return;
        difficulty = level;
        resetGame();
    }

    
    let getActivePlayer = ()=> activePlayer;
    let getPlayers = ()=> [...players];
    let getIsGameover = ()=> isGameOver;
    let getWinningCombo = ()=> winningcombo;
    let getVsBot = ()=> vsBot;
    let getDifficulty =()=> difficulty;

    return{
        playTurn,
        resetGame,
        startGame,
        getActivePlayer,
        getPlayers,
        getIsGameover,
        getWinningCombo,
        setMode,
        setDifficulty,
        getVsBot,
        getDifficulty

    }
})();

const botAI = (() => {
    const WINNING_COMBOS = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    const getAvailableMoves = (board) => {
        const empty = [];
        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") empty.push(i);
        }
        return empty;
    };

    const hasWon = (board, marker) => {
        return WINNING_COMBOS.some(([a, b, c]) =>
            board[a] === marker && board[b] === marker && board[c] === marker
        );
    };

    const getRandomMove = (board) => {
        const empty = getAvailableMoves(board);
        const randomPos = Math.floor(Math.random() * empty.length);
        return empty[randomPos];
    };

    const findWinningMove = (board, marker) => {
        const copy = [...board];
        for (const i of getAvailableMoves(copy)) {
            copy[i] = marker;
            if (hasWon(copy, marker)) return i;
            copy[i] = "";
        }
        return null;
    };

    const getMediumMove = (board, botMarker, humanMarker) => {
        const winMove = findWinningMove(board, botMarker);
        if (winMove !== null) return winMove;

        const blockMove = findWinningMove(board, humanMarker);
        if (blockMove !== null) return blockMove;

        if (board[4] === "") return 4;

        return getRandomMove(board);
    };

    const minimax = (board, depth, isMaximizing, botMarker, humanMarker) => {
        // Subtracting depth prefers faster wins and delays unavoidable losses.
        if (hasWon(board, botMarker)) return 10 - depth;
        if (hasWon(board, humanMarker)) return depth - 10;

        const available = getAvailableMoves(board);
        if (available.length === 0) return 0;

        let bestScore = isMaximizing ? -Infinity : Infinity;
        const nextMarker = isMaximizing ? botMarker : humanMarker;

        for (const i of available) {
            board[i] = nextMarker;
            const score = minimax(board, depth + 1, !isMaximizing, botMarker, humanMarker);
            board[i] = "";
            bestScore = isMaximizing ? Math.max(bestScore, score) : Math.min(bestScore, score);
        }

        return bestScore;
    };

    const getBestMove = (board, botMarker, humanMarker) => {
        const copy = [...board];
        let bestScore = -Infinity;
        let bestMove = null;

        for (const i of getAvailableMoves(copy)) {
            copy[i] = botMarker;
            const score = minimax(copy, 0, false, botMarker, humanMarker);
            copy[i] = "";
            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }

        return bestMove;
    };

    const DIFFICULTY_HANDLERS = {
        easy: (board) => getRandomMove(board),
        medium: (board, botMarker, humanMarker) => getMediumMove(board, botMarker, humanMarker),
        hard: (board, botMarker, humanMarker) => getBestMove(board, botMarker, humanMarker)
    };

    const chooseMove = (board, botMarker, humanMarker, difficulty) => {
        const pickMove = DIFFICULTY_HANDLERS[difficulty] || getMediumMove;
        return pickMove(board, botMarker, humanMarker);
    };

    return { chooseMove };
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
    const modePvpBtn = document.getElementById("mode-pvp");
    const modeBotBtn = document.getElementById("mode-bot");
    const difficultyBar = document.getElementById("difficulty-bar");
    const diffBtns = document.querySelectorAll(".diff-btn");
    const p2Name = document.getElementById("p2-name");
    let isBotThinking = false;
    let botTimer = null;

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
            box.disabled = board[i]!=="" || gameController.getIsGameover() || isBotThinking;
        });
        const Players = gameController.getPlayers();
        p1Score.textContent = Players[0].getWins();

        p2Score.textContent = Players[1].getWins();

        const activePlayer = gameController.getActivePlayer();
        player1Box.classList.toggle("active",!gameController.getIsGameover() && activePlayer.getMarker() === "X");
        
        player2Box.classList.toggle("active",!gameController.getIsGameover() && activePlayer.getMarker() === "O");

        modePvpBtn.classList.toggle("active", !gameController.getVsBot());

        modeBotBtn.classList.toggle("active", gameController.getVsBot());

        difficultyBar.classList.toggle("hidden", !gameController.getVsBot());

        diffBtns.forEach(btn =>{
            btn.classList.toggle("active", btn.dataset.diff === gameController.getDifficulty());
        });

        p2Name.textContent = Players[1].getName();


        if(wincombo){
            statusText.textContent = `${activePlayer.getName()} wins!`
        }
        else if(gameController.getIsGameover()){
            statusText.textContent = "It's a Tie!";
        }
        else if(isBotThinking){
            statusText.textContent = "Bot is thinking...";
        }
        else{
            statusText.textContent = `${activePlayer.getName()}'s turn (${activePlayer.getMarker()})`
        }
        resetBtn.textContent = gameController.getIsGameover() ? "Play Again" : "Restart Round";

    }

    const cancelBotTurn = () => {
        if (botTimer !== null) {
            clearTimeout(botTimer);
            botTimer = null;
        }
        isBotThinking = false;
    };

    const triggerBotTurn = () => {
        if (gameController.getIsGameover() || !gameController.getActivePlayer().isComputer()) {
            return;
        }

        isBotThinking = true;
        render();

        botTimer = setTimeout(() => {
            const [human, bot] = gameController.getPlayers();
            const move = botAI.chooseMove(
                gameBoard.getBoard(),
                bot.getMarker(),
                human.getMarker(),
                gameController.getDifficulty()
            );
            isBotThinking = false;
            botTimer = null;
            gameController.playTurn(move);
            render();
        }, 400);
    };

    boardScreen.addEventListener("click", e => {
        const clickedBox = e.target.closest(".box");
        if(!clickedBox || isBotThinking || gameController.getActivePlayer().isComputer()){
            return;
        }
        const index = Number(clickedBox.dataset.index);
        gameController.playTurn(index);
        render();
        triggerBotTurn();
    });

    const resetWith = (action) => {
        cancelBotTurn();
        action();
        render();
    };

    resetBtn.addEventListener("click", () => resetWith(() => gameController.resetGame()));

    newGameBtn.addEventListener("click", () => resetWith(() => gameController.startGame()));

    modePvpBtn.addEventListener("click", () => {
        if (!gameController.getVsBot()) return;
        resetWith(() => gameController.setMode(false));
    });

    modeBotBtn.addEventListener("click", () => {
        if (gameController.getVsBot()) return;
        resetWith(() => gameController.setMode(true));
    });

    diffBtns.forEach(btn =>{
        btn.addEventListener("click", () => {
            if (btn.dataset.diff === gameController.getDifficulty()) return;
            resetWith(() => gameController.setDifficulty(btn.dataset.diff));
        });
    });




    render();

})();



