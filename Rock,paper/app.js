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

let Skore_Vyhry = 0;
let Skore_Prohry = 0;

function hraj() {
    //zjistime volbu hrace
    const hrac = document.querySelector("input[name='hrac']:checked").value;
    console.log(hrac);
    const volby = ["Kamen", "Nuzky", "Papir", "Tapir", "Spock"];
    const cpu = volby[Math.floor((Math.random() * volby.length))];
    console.log("Cpu: " + cpu)
    document.getElementById("cpu_div").innerText = cpu;

    Skore_Vyhry = localStorage.getItem("Skore_Vyhry");
    Skore_Prohry = localStorage.getItem("Skore_Prohry");

    switch (hrac) {
        case "Kamen":
            switch (cpu) {
                case "Kamen":
                    document.getElementById("result_div").innerText = "remiza"
                    break;
                case "Nuzky": 
                    document.getElementById("result_div").innerText = "vyhra"
                    break;
                case "Papir":
                    document.getElementById("result_div").innerText = "prohra"
                    break;
                case "Tapir": 
                    document.getElementById("result_div").innerText = "vyhra"
                    break;
                case "Spock":
                    document.getElementById("result_div").innerText = "prohra"
                    break;
            }
            break;
        case "Nuzky": 
            switch (cpu) {
                case "Kamen":
                    document.getElementById("result_div").innerText = "prohra"
                    break;
                case "Nuzky": 
                    document.getElementById("result_div").innerText = "remiza"
                    break;
                case "Papir":
                    document.getElementById("result_div").innerText = "vyhra"
                    break;
                case "Tapir": 
                    document.getElementById("result_div").innerText = "vyhra"
                    break;
                case "Spock":
                    document.getElementById("result_div").innerText = "prohra"
                    break;
            }
            break;
        case "Papir":
            switch (cpu) {
                case "Kamen":
                    document.getElementById("result_div").innerText = "vyhra"
                    break;
                case "Nuzky": 
                    document.getElementById("result_div").innerText = "prohra"
                    break;
                case "Papir":
                    document.getElementById("result_div").innerText = "remiza"
                    break;
                case "Spock": 
                    document.getElementById("result_div").innerText = "vyhra"
                    break;
                case "Tapir":
                    document.getElementById("result_div").innerText = "prohra"
                    break;
            }
            break;
            case "Tapir":
                switch (cpu) {
                    case "Papir":
                        document.getElementById("result_div").innerText = "vyhra"
                        break;
                    case "Nuzky": 
                        document.getElementById("result_div").innerText = "prohra"
                        break;
                    case "Tapir":
                        document.getElementById("result_div").innerText = "remiza"
                        break;
                    case "Spock": 
                        document.getElementById("result_div").innerText = "vyhra"
                        break;
                    case "Kamen":
                        document.getElementById("result_div").innerText = "prohra"
                        break;
                }
                break;
                case "Spock":
                    switch (cpu) {
                        case "Kamen":
                            document.getElementById("result_div").innerText = "vyhra"
                            break;
                        case "Nuzky": 
                            document.getElementById("result_div").innerText = "vyhra"
                            break;
                        case "Spock":
                            document.getElementById("result_div").innerText = "remiza"
                            break;
                        case "Papir": 
                            document.getElementById("result_div").innerText = "prohra"
                            break;
                        case "Tapir":
                            document.getElementById("result_div").innerText = "prohra"
                            break;
                    }
                    break;
    }

    if (document.getElementById("result_div").innerText === "vyhra"){
        Skore_Vyhry++;
        console.log(Skore_Vyhry);
        localStorage.setItem("Skore_Vyhry", Skore_Vyhry);
    }

    if (document.getElementById("result_div").innerText === "prohra"){
        Skore_Prohry++;
        console.log(Skore_Prohry);
        localStorage.setItem("Skore_Prohry", Skore_Prohry);
    }

}   