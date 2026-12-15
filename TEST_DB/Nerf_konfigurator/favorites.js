window.onload = function() {
    initDB().then(function() {
        vypisOblibene();
    });
};

function vypisOblibene() {
    getAllFavorites().then(function(data) {
        var div = document.getElementById("seznam");

        if (data.length === 0) {
            div.innerHTML = "<p>Nemáš uloženou žádnou kombinaci.</p>";
            return;
        }

        var html = "";

        for (var i = 0; i < data.length; i++) {
            var item = data[i];

            html += "<div class='oblKarta'>";
            html += "<h2>" + nazevZbrane(item.primary) + " + " + nazevZbrane(item.secondary) + "</h2>";
            html += "<img src='" + obrazekZbrane(item.primary) + "' alt='Primary'>";
            html += "<img src='" + obrazekZbrane(item.secondary) + "' alt='Secondary'>";
            html += "<br>";
            html += "<button onclick=\"zobrazKombinaci('" + item.primary + "', '" + item.secondary + "')\">Zobrazit</button>";
            html += "<button onclick='smazatKombinaci(" + item.id + ")'>Smazat</button>";
            html += "</div>";
        }

        div.innerHTML = html;
    });
}

function zobrazKombinaci(primary, secondary) {
    window.location.href = "index.html?primary=" + primary + "&secondary=" + secondary;
}

function smazatKombinaci(id) {
    deleteFavorite(id).then(function() {
        vypisOblibene();
    });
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
