if("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js")
        .then(registration => {
            console.log("Service Worker registered with scope: ", registration.scope);
        })
        .catch(error => {
            console.log("Service Worker registration failed: ", error);
        });
    });
}


window.onload = function() {
    
    const chapter = sessionStorage.getItem('selectedChapter') ||"DarkAngels";
    
    const weapon = sessionStorage.getItem('selectedWeapon') || "Bolter";

    document.getElementById('chapter-text').innerText = chapter;

    document.getElementById('weapon-text').innerText = weapon;

    const img = document.getElementById('marine-img');
    const chapterKey = chapter === "DarkAngels" ? "DarkAngel" : "SpaceWolf";
    const weaponKey = weapon.toLowerCase() === "bolter" ? "bolter" : "melta";
    img.src = `img/${chapterKey}${weaponKey}.png`;
};