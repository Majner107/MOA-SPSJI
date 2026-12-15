// Hlavní stránka konfigurátoru.

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("sw.js");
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

    document.getElementById("Name").innerText = nazevZbrane(primary);

    document.getElementById("Img").src = obrazekZbrane(primary);
}

function nastavZbraneZAdresy() {
    // Tady se načte kombinace po kliknutí na oblíbenou kombinaci.
    // V adrese je potom například: index.html?primary=titan&secondary=stryfe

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
    if (id === "AR") return "AR";
    if (id === "GB") return "GB";
    if (id === "eaglepoint") return "Eaglepoint";
    if (id === "stryfe") return "Stryfe";
    if (id === "disruptor") return "Disruptor";
    if (id === "firestrike") return "FireStrike";

    return "Empty";
}

function obrazekZbrane(id) {
    return "img/" + id + ".png";
}
