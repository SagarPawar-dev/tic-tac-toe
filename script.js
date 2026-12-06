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