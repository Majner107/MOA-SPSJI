// při načtení stránky
updateUnits();

// změní jednotky podle typu
function updateUnits() {
    let type = document.getElementById("type").value;
    let from = document.getElementById("from");
    let to = document.getElementById("to");

    from.innerHTML = "";
    to.innerHTML = "";

    if (type === "length") {
        from.innerHTML += "<option value='m'>m</option>";
        from.innerHTML += "<option value='km'>km</option>";
        from.innerHTML += "<option value='cm'>cm</option>";

        to.innerHTML = from.innerHTML;
    }

    if (type === "weight") {
        from.innerHTML += "<option value='kg'>kg</option>";
        from.innerHTML += "<option value='g'>g</option>";
        from.innerHTML += "<option value='t'>t</option>";

        to.innerHTML = from.innerHTML;
    }

    if (type === "temperature") {
        from.innerHTML += "<option value='C'>°C</option>";
        from.innerHTML += "<option value='F'>°F</option>";
        from.innerHTML += "<option value='K'>K</option>";

        to.innerHTML = from.innerHTML;
    }
}

// hlavní převod
function convert() {
    let value = Number(document.getElementById("value").value);
    let type = document.getElementById("type").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let result = 0;

    if (isNaN(value)) {
        document.getElementById("result").innerText = "Zadej číslo!";
        return;
    }

    // DÉLKA
    if (type === "length") {
        if (from === "m" && to === "km") result = value / 1000;
        else if (from === "km" && to === "m") result = value * 1000;
        else if (from === "m" && to === "cm") result = value * 100;
        else if (from === "cm" && to === "m") result = value / 100;
        else result = value;
    }

    // HMOTNOST
    if (type === "weight") {
        if (from === "kg" && to === "g") result = value * 1000;
        else if (from === "g" && to === "kg") result = value / 1000;
        else if (from === "kg" && to === "t") result = value / 1000;
        else if (from === "t" && to === "kg") result = value * 1000;
        else result = value;
    }

    // TEPLOTA
    if (type === "temperature") {
        if (from === "C" && to === "F") result = value * 9 / 5 + 32;
        else if (from === "F" && to === "C") result = (value - 32) * 5 / 9;
        else if (from === "C" && to === "K") result = value + 273.15;
        else if (from === "K" && to === "C") result = value - 273.15;
        else result = value;
    }

    document.getElementById("result").innerText =
        value + " " + from + " = " + result + " " + to;
}
