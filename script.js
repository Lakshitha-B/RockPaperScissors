const btn = document.querySelectorAll("button");
const answer=document.querySelector(".result");
const myscore=document.getElementById("myScore");
const compscore=document.getElementById("ComputerScore");
let playerScore=0;
let ComputerScore=0;
btn.forEach((button) => {
  button.addEventListener("click", () => {
    let val=button.id;
    let compVal=computerValue();
    let result=Results(val,compVal);
    answer.innerHTML=result;
    myscore.innerHTML=playerScore;
    compscore.innerHTML=ComputerScore;
  });
});

function computerValue(){
  const options=['rock','paper','scissor'];
  const ans=Math.floor(Math.random() *options.length);
  return options[ans];
}

function Results(val,compVal){

  let ans;
  if(val==compVal){
    ans="draw";
  }
 else if((val=='rock' && compVal=='scissor')||
(val=='paper' && compVal=='rock')||
(val=='scissor' && compVal=='paper')){
  ans=`You won! computer is ${compVal}`;
  playerScore++;
}
else{
  ans=`You lost! computer is ${compVal}`;
  ComputerScore++;
}
  return ans;
}
