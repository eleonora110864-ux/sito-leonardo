const voce1=document.getElementById("voce1");
const voce2=document.getElementById("voce2");
const voce3=document.getElementById("voce3");
const voce4=document.getElementById("voce4");
const voce5=document.getElementById("voce5");
const menuButt=document.getElementById("menuButt");

let menuFlag=0;

menuButt.addEventListener("click", ()=>{
    if(menuFlag){
        voce1.style.right="-1150px";
        voce2.style.right="-1073px";
        voce3.style.right="-974px";
        voce4.style.right="-712px";
        voce5.style.right="-488px";
        menuButt.textContent="=";
        menuFlag=1-menuFlag;
        
    }else{
        voce1.style.right="0px";
        voce2.style.right="0px";
        voce3.style.right="0px";
        voce4.style.right="0px";
        voce5.style.right="0px";
        menuButt.textContent="X";
        menuFlag=1-menuFlag;
    }
})