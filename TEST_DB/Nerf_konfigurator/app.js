// Hlavní stránka konfigurátoru.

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
    initDB().then(function() {
        nastavZbraneZAdresy();
        zobrazZbrane();

        document.getElementById("primary").onchange = zobrazZbrane;
        document.getElementById("secondary").onchange = zobrazZbrane;

        document.getElementById("ulozit").onclick = function() {
            var primary = document.getElementById("primary").value;
            var secondary = document.getElementById("secondary").value;

            addFavorite(primary, secondary).then(function(ok) {
                if (ok) {
                    alert("Kombinace byla uložena.");
                }
            });
        };
    });
};

function zobrazZbrane() {
    var primary = document.getElementById("primary").value;
    var secondary = document.getElementById("secondary").value;

    document.getElementById("primaryName").innerText = nazevZbrane(primary);
    document.getElementById("secondaryName").innerText = nazevZbrane(secondary);

    document.getElementById("primaryImg").src = obrazekZbrane(primary);
    document.getElementById("secondaryImg").src = obrazekZbrane(secondary);
}

function nastavZbraneZAdresy() {
    var params = new URLSearchParams(window.location.search);
    var primary = params.get("primary");
    var secondary = params.get("secondary");

    if (primary !== null) {
        document.getElementById("primary").value = primary;
    }

    if (secondary !== null) {
        document.getElementById("secondary").value = secondary;
    }
}

function nazevZbrane(id) {
    if (id === "eaglepoint") return "Eaglepoint";
    if (id === "turbine") return "Turbine";
    if (id === "phoenix") return "Phoenix";
    if (id === "warden") return "Warden";
    if (id === "commander") return "Commander";
    if (id === "volt") return "Volt";

    return "Empty";
}

function obrazekZbrane(id) {
    return "img/" + id + ".png";
}
