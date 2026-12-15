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
    

    if((isNaN(op1) & isNaN(op2)) || (isNaN(op2) & isNaN(op3)) || (isNaN(op1) & isNaN(op3)))
    {
        document.getElementById("error").innerText = "Zadejte 2 platne hodnoty"
    }
    else if (isNaN(op1))
    {
        let vysledek;
        vysledek = op3 * op2;
        document.getElementById("operand1").value = vysledek;
    }else if (isNaN(op2))
    {
        let vysledek;
        if (op3 == 0)
        {
            document.getElementById("error").innerText = "Nelze delit nulou"
        }else{
            vysledek = op1 / op3;
            document.getElementById("operand2").value = vysledek;
        }  
    }else if (isNaN(op3))
    {
        let vysledek;
        if (op2 == 0)
        {
            document.getElementById("error").innerText = "Nelze delit nulou"
        }else{
            vysledek = op1 / op2;
        document.getElementById("operand3").value = vysledek;
        }         
    }else 
    {
        document.getElementById("error").innerText = "Zadejte 2 platne hodnoty"
    }


    

    
    
    
}