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
    const op3 = parseFloat(document.getElementById("operand3").value)
    let D;
    let x1;
    let x2;


    document.getElementById("vysledek1").innerText = null
    document.getElementById("vysledek2").innerText = null
    document.getElementById("D").innerText = null
    document.getElementById("rov").innerText = null

    if((isNaN(op1)) || (isNaN(op2)) || (isNaN(op3))) {

        x1 = "zadejte cisla"

        document.getElementById("vysledek1").innerText = (x1)
    }else {
        D = (op2 * op2)-(4*op1*op3)

        document.getElementById("D").innerText = "D = " + D
    }
    if (D>=0){
        x1 = (-op2 + Math.sqrt(D))/(2*op1)
        
        x2 = (-op2 - Math.sqrt(D))/(2*op1)

        document.getElementById("vysledek1").innerText = ("x1 = " + x1)
        document.getElementById("vysledek2").innerText = ("x2 = " + x2)
    } else if (D<0){
        let imgPart;
        let realPart;

        realPart = -op2 /(2*op1);
        imgPart = Math.sqrt(-D) / (2 * op1);
        x1 =  realPart + " + " + imgPart + "i"
        x2 =  realPart + " - " + imgPart + "i"

        document.getElementById("vysledek1").innerText = ("x1 = " + x1)
        document.getElementById("vysledek2").innerText = ("x2 = " + x2)
    }
    if (op2 >= 0) {
        document.getElementById("rov").innerText = op1 + "x\u00B2 + " + op2 + "x + " + op3
    } else if (op2 < 0) {
        document.getElementById("rov").innerText = op1 + "x\u00B2 - " + -op2 + "x + " + op3
    }

    
    
    
}