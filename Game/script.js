let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");

let para=document.querySelector("#msg");
let userpara=document.querySelector("#YourScore");
let Comppara=document.querySelector("#CompScore");


const getCompChoice=()=>{
    const option=["Rock","Paper","Scissor"];
    const val=(Math.floor(Math.random()*3));
    return option[val];
}

const drawGame=()=>{
    console.log("Game was a Draw");
    para.innerText="Game was Drawn";
    para.style.backgroundColor="orange";
}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin===true){
        userScore++;
        userpara.innerText=userScore;
        console.log("You Won")
        para.innerText=`Congratulations You Won! ${userChoice} beats ${compChoice}`;
        para.style.backgroundColor="green";
    }
    else{
        compScore++;
        Comppara.innerText=compScore;
        console.log("Comp won");
        para.innerText=`OOPS!Comp Won ${compChoice} beats ${userChoice}`;
        para.style.backgroundColor="Red";
    }
}

const playgame=(userChoice)=>{
    console.log("user Choice: ",userChoice);
    const compChoice=getCompChoice();
    console.log("CompChoice: ",compChoice);

    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="Rock"){
            userWin=compChoice==="Paper"?false:true;
        }
        else if(userChoice==="Paper"){
            userWin=compChoice==="Scissor"?false:true;
        }
        else{
            userWin=compChoice==="Rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playgame(userChoice);
    })
})