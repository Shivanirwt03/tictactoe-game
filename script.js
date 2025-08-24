let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let winnerMessage = document.querySelector(".winner-message");
let newbtn= document.querySelector(".new");
let turn0 = true;
let resetTimeout;
let win=[
[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("buttonclick");
        if(turn0===true){
            box.innerHTML="X";
            turn0=!turn0;
        }
        else{
            box.innerHTML="O";
             turn0=!turn0;
        }
        box.disabled=true;
        checkWinner();
    });
});
const checkWinner=()=>{
    for(pattern of win){
        let pos0 = boxes[pattern[0]].innerText;
        let pos1 = boxes[pattern[1]].innerText;
        let pos2 = boxes[pattern[2]].innerText;
        if(pos0 !=""&& pos1!="" &&pos2!=""){
            if(pos0===pos1&&pos1===pos2){
                winnerMessage.innerHTML=`WINNER IS ${pos0}`;
                winnerMessage.classList.remove("hide");
             resetTimeout=setTimeout(()=>{
             resetGame();
            },4000);
            break;
            }
           
        }
    }
};
const resetGame =()=>{
    clearTimeout(resetTimeout);
    turn0=true;
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
       
       winnerMessage.classList.add("hide");
        winnerMessage.textContent="";
    }
};
resetbtn.addEventListener("click",resetGame);
newbtn.addEventListener("click",resetGame);
