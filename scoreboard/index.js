
let countEl = document.getElementById("score-home")
let countElguest = document.getElementById("score-guest")

let scoreHome = 0 
let scoreGuest = 0 

function plusOne(){
    scoreHome+=1
    countEl.textContent = scoreHome
}

function plusTwo(){
    scoreHome+=2
    countEl.textContent = scoreHome
}

function plusThree(){
    scoreHome+=3
    countEl.textContent = scoreHome
}

function plusOneGuest(){
    scoreGuest+=1
    countElguest.textContent = scoreGuest            
}

function plusTwoGuest(){
    scoreGuest+=2
    countElguest.textContent = scoreGuest
            
}

function plusThreeGuest(){
    scoreGuest+=3
    countElguest.textContent = scoreGuest
            
}


function reset() {
    countEl.textContent = 0
    countElguest.textContent = 0
     scoreHome = 0
     scoreGuest = 0
}

