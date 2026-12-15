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


//glob. promenna pro aktualni hodnotu citace

let counter = 0;
document.getElementById("counter_span").innerText = counter;

//verze 1, pro kazde tlacitko jina metoda
/*
function add() {
    counter++;
    document.getElementById("counter_span").innerText = counter;
}

function sub() {
    counter--;
    document.getElementById("counter_span").innerText = counter;
}

function reset() {
    counter = 0;
    document.getElementById("counter_span").innerText = counter;
}
*/

//meze

const MAX_COUNTER_VAL = 10;
const MIN_COUNTER_VAL = -10;



function btn_management(operation) {
    //podle operace vykoname akci

    //kontrola
let pom = 1;
    if (document.getElementById("double_check").checked) {
        pom = 2;
    }

    switch(operation) {
        case "add":
            if(counter < MAX_COUNTER_VAL) {
            counter = counter + pom;
            }
            break;
            

        case "sub":
            if(counter > MIN_COUNTER_VAL) {
            counter = counter - pom;
            }
            break;
        
        case "reset":
            counter = 0;
            break;
    }
    document.getElementById("counter_span").innerText = counter;
}

