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


function pocitej() {
    const op1 = parseFloat(document.getElementById("operand1").value)
    const op2 = parseFloat(document.getElementById("operand2").value)
    const oper = document.getElementById("operace").value;
    let vyusledek;

    if((isNaN(op1)) || (isNaN(op2))) {

        vyusledek = "zadejte platna cisla"
    } else if((op2 === 0) && (oper === "divide")) {
        vyusledek = "Delit 0 nelze";
    }
    else {
        switch (oper) {
            case "add":
                vyusledek = op1 + op2;
                break;

            case "subtract":
                vyusledek = op1 - op2;
                break;

            case "multiply":
                vyusledek = op1 * op2;
                break;

            case "divide":
                vyusledek = op1 / op2;
                break;
            default:
                vyusledek = chyba;
                break;
        }
    }

    document.getElementById("vysledek").innerText = vyusledek
}