let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let megContainer = document.querySelector(".mesg-container");
let message = document.querySelector("#mesg")
let turnO = true; //player X ,player O


const winPattern = [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // Diagonals
    [0, 4, 8],
    [2, 4, 6]
];
// to disabale boxes
const disabaleBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}
// to enable boxes 
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        megContainer.classList.add("hide")
    }
}
// new game button logic
const resetLogic = () => {
    turnO = "O";
    enableBoxes();
}
// to return the O  or X in boxes
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X"
            turnO = true;
        }
        box.disabled = true;
        checkWinner();

    });
});

//to declared the winner
const declareWinner = (winner) => {
    message.innerText = `Congratulations, Winner is ${winner}`;
    megContainer.classList.remove("hide");
    disabaleBoxes();
}

//to check the winner
const checkWinner = () => {
    for (pattern of winPattern) {
        //console.log(pattern[0],pattern[1],pattern[2]);

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log("winner", pos1);
                declareWinner(pos1);

            }

        }
    }
}
newGameBtn.addEventListener("click", resetLogic);
resetBtn.addEventListener("click", resetLogic);