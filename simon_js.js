let gSeq=[];
let uSeq=[];
let started=false;
let level=0;
let h2=document.querySelector("h2");
let btns=["blue","red","yellow","green"];
document.addEventListener("keypress",function(){
    if (started==false){
        started=true;
        levelUp();
    }
});

function bFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function uFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    uSeq=[];
    level++; 
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    gSeq.push(randColor);
    console.log(gSeq);
    bFlash(randBtn);
}

function checkAns(i){
    if(uSeq[i]===gSeq[i]){
        if (uSeq.length==gSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h2.innerHTML=`Game Over! Your sore was <br>${level}</b></b> Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function() {
        document.querySelector("body").style.backgroundColor="white";
    },150);
        reset();
    }
}


function btnPress(){
    console.log(this);
    let btn=this;
    uFlash(btn);
    uColor=btn.getAttribute("id");
    uSeq.push(uColor);
    checkAns(uSeq.length-1);
}
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    uSeq=[];
    gSeq=[];
    level=0;
}