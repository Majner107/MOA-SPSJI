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

const marinesWitch = document.getElementById("spaceMarine_check");
const marineImg = document.getElementById("spaceMarine_img");

marinesWitch.addEventListener("change", onMarineSwitchChange)

function onMarineSwitchChange(event){
    if (marinesWitch.checked) {
        marineImg.src = "Shooting.gif";
    }
    else{
        marineImg.src = "NotShooting.jpg";
    }
}
