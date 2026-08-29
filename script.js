// const { element } = require("three/tsl")

console.log("Welcome")
let turn = new Audio("click.mp3")
let t="X"

const changeturn = () =>{
    return t==="X"?"0":"X"
}

const checkwin = () =>{
    let boxtext=document.getElementsByClassName('boxtext');
    let wins=[
        [0,1,2,-425,37,0],
        [3,4,5,-425,180,0],
        [6,7,8,-425,330,0],
        [0,3,6,-573,180,90],
        [1,4,7,-427,180,90],
        [2,5,8,-281,180,90],
        [0,4,8,-425,180,45],
        [2,4,6,-425,180,135],
    ]
    wins.forEach(e=>{
        if((boxtext[e[0]].innerText===boxtext[e[1]].innerText) && (boxtext[e[2]].innerText===boxtext[e[1]].innerText) && (boxtext[e[0]].innerText!=="")){
            document.querySelector('.info').innerText=boxtext[e[0]].innerText+" Won!"
            document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width="150px";
            document.querySelector(".line").style.transform=`translate(${e[3]}px , ${e[4]}px) rotate(${e[5]}deg)`
        }
    })
}


let boxes=document.getElementsByClassName("box");
Array.from(boxes).forEach(element =>{
    let boxtext = element.querySelector('.boxtext');
    element.addEventListener('click',()=>{
        if(boxtext.innerText===''){
            boxtext.innerText=t;
            t=changeturn();
            turn.play();
            document.getElementsByClassName("info")[0].innerText = "Turn for "+ t;
            checkwin();
        }
    })
})

reset.addEventListener('click',()=>{
    let boxtexts=document.querySelectorAll('.boxtext');
    Array.from(boxtexts).forEach(element=>{
        element.innerText=""

    })
    document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width="0px";
    document.getElementsByClassName("info")[0].innerText = "Turn for X"
    t="X";
    document.querySelector(".line").style.transform = "translate(0px, 0px) rotate(0deg)";
})

