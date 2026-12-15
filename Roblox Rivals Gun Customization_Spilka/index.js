if("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
        .then(registration => {
            console.log("SW registred with scope: ", registration.scope);
        })
        .catch(error => {
            console.log("SW registration failed: ", error);
        });
    });
}

window.onload = function() {
    initDB().then(function() {
        nastavZbraneZAdresy();
        zobrazZbrane();

        document.getElementById("primary").onchange = zobrazZbrane;
        document.getElementById("skin").onchange = zobrazZbrane;
        document.getElementById("Wrap").onchange = zobrazZbrane;

    });
};

function zobrazZbrane() {
    var primary = document.getElementById("primary").value;
    var Skin = document.getElementById("skin").checked;
    var Wrap = document.getElementById("Wrap").checked;

    console.log("skin = ", Skin);
    console.log("Wrap = ", Wrap);
   
    var tmp = nazevZbrane(primary, Skin, Wrap)
    document.getElementById("Img").src = obrazekZbrane(tmp);
}

function nastavZbraneZAdresy() {
    var params = new URLSearchParams(window.location.search);
    var primary = params.get("primary");

    if (primary !== null) {
        document.getElementById("primary").value = primary; 
    }
}

function nazevZbrane(id, Skin, Wrap) {
    if (id === "AR" && Skin === false && Wrap === false) return "AR";
    if (id === "AR" && Skin === true && Wrap === false) return "AR+Skin";
    if (id === "AR" && Skin === false && Wrap === true) return "AR+Wrap";
    if (id === "AR" && Skin === true && Wrap === true) return "AR+Skin+Wrap";

    if (id === "GB" && Skin === false && Wrap === false) return "GB";
    if (id === "GB" && Skin === true && Wrap === false) return "GB+Skin";
    if (id === "GB" && Skin === false && Wrap === true) return "GB+Wrap";
    if (id === "GB" && Skin === true && Wrap === true) return "GB+Skin+Wrap";


    return "Empty";
}

function obrazekZbrane(id) {
    return "img/" + id + ".png";
}

function ulozit(){

    var primary = document.getElementById("primary").value;
    var Skin = document.getElementById("skin").checked;
    var Wrap = document.getElementById("Wrap").checked;

    console.log("skin = ", Skin);
    console.log("Wrap = ", Wrap);
   
    var tmp = nazevZbrane(primary, Skin, Wrap);

    addFavorite(tmp);
}