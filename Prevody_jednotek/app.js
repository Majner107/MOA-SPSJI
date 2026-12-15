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



// hlavní převod
function convert() {
    let cislo = Number(document.getElementById("cislo").value);
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let result = 0;

    if ((cislo == "")) {
        document.getElementById("result").innerText = "Zadej číslo!";
        return;
    }
    else {
        if (from === "m" && to === "km") result = cislo / 1000;
        else if (from === "km" && to === "m") result = cislo * 1000;
        else if (from === "m" && to === "mm") result = cislo * 1000;
        else if (from === "mm" && to === "m") result = cislo / 100;
        else if (from === "km" && to === "mm") result = cislo * 1000000;
        else if (from === "mm" && to === "km") result = cislo / 1000000;
        else result = cislo;

        document.getElementById("result").innerText =
        cislo + " " + from + " = " + result + " " + to;
    }

    
}
