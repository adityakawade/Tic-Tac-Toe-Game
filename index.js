
let player = "X"

let array = Array(9).fill(null)

let gameOver = false

const updateStatus = () => {
    const statusEle = document.getElementById("status")
    if (gameOver) {
        return;
    }
    statusEle.innerHTML = `Player ${player}'s Turn`
}

const checkWinner = () => {
    if (array[0] === array[1] && array[1] === array[2] && array[0] !== null) {
        document.getElementById("status").innerHTML = `🎉 Player ${array[0]} Wins!`
        gameOver = true
        return true;
    }
    if (array[3] === array[4] && array[4] === array[5] && array[3] !== null) {
        document.getElementById("status").innerHTML = `🎉 Player ${array[3]} Wins!`
        gameOver = true
        return true;
    }
    if (array[6] === array[7] && array[7] === array[8] && array[6] !== null) {
        document.getElementById("status").innerHTML = `🎉 Player ${array[6]} Wins!`
        gameOver = true
        return true;
    }
    if (array[0] === array[3] && array[3] === array[6] && array[0] !== null) {
        document.getElementById("status").innerHTML = `🎉 Player ${array[0]} Wins!`
        gameOver = true
        return true;
    }
    if (array[1] === array[4] && array[4] === array[7] && array[1] !== null) {
        document.getElementById("status").innerHTML = `🎉 Player ${array[1]} Wins!`
        gameOver = true
        return true;
    }
    if (array[2] === array[5] && array[5] === array[8] && array[2] !== null) {
        document.getElementById("status").innerHTML = `🎉 Player ${array[2]} Wins!`
        gameOver = true
        return true;
    }
    if (array[0] === array[4] && array[4] === array[8] && array[0] !== null) {
        document.getElementById("status").innerHTML = `🎉 Player ${array[0]} Wins!`
        gameOver = true
        return true;
    }
    if (array[2] === array[4] && array[4] === array[6] && array[2] !== null) {
        document.getElementById("status").innerHTML = `🎉 Player ${array[2]} Wins!`
        gameOver = true
        return true;
    }
    if (!array.includes(null)) {
        document.getElementById("status").innerHTML = `🤝 It's a Tie!`
        gameOver = true
        return true;
    }
    return false;
}

const handleClick = (ele) => {
    // if (gameOver) {
    //     return;
    // }
    let index = Number(ele.id);
    if (array[index] !== null) {
        return;
    }
    array[index] = player;
    ele.innerHTML = player;
    
    if (checkWinner()) {
        return;
    }
    
    if (player === "X") {
        player = "O"
    } else {
        player = "X"
    }
    updateStatus();
}

const resetGame = () => {
    player = "X"
    array = Array(9).fill(null)
    gameOver = false
    updateStatus()
    
    const cols = document.querySelectorAll(".col")
    cols.forEach(col => {
        col.innerHTML = ""
    })
}
