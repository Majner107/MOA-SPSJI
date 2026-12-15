window.onload = function() {
    let Skore_Vyhry = localStorage.getItem("Skore_Vyhry");
    let Skore_Prohry = localStorage.getItem("Skore_Prohry");
    document.getElementById("Skore_Vyhry").innerText = Skore_Vyhry;
    document.getElementById("Skore_Prohry").innerText = Skore_Prohry;

}

function resetSkore() {
    localStorage.setItem("Skore_Vyhry", 0);
    localStorage.setItem("Skore_Prohry", 0);
    document.getElementById("Skore_Vyhry").innerText = localStorage.getItem("Skore_Vyhry");
    document.getElementById("Skore_Prohry").innerText = localStorage.getItem("Skore_Prohry");
    alert("Skore bylo resetovano");
}