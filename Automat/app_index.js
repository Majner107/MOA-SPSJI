if("serviceWorker" in navigator){
    window.addEventListener("load",() => {
        navigator.serviceWorker.register("/sw.js")
        .then(registration => {
            console.log("Service Worker registered whith scope: ", registration)
        })
        .catch(error => {
            console.log("Service Workers regstration failed: ", error)
        });
    });
}


let che_prob = 33;
let lem_prob = 34;
let mel_prob = 33;

let cut_bet = 10;
let cash = 1000;

const cur_bet_span = document.getElementById("cur_bet_span");
const cur_bet_input = document.getElementById("cur_bet_input");
const result_div = document.getElementById("result_div");

const slots = document.querySelectorAll("div[class ='slot']");

function changeBet() {
    let bet = parseInt(cur_bet_input.value);

    if ((bet>0) && (bet <= cash))
    {
        cut_bet = bet;

        sessionStorage.setItem("cur_bet", cur_bet);

        cur_bet_span.innerText = cur_bet;

        cur_bet_input.value = cur_bet;

        console.log("sazka je:" + cur_bet)


    }
    else{
        alert("neplatna sazka")

        cur_bet_input.value = cur_bet;
    }

}
