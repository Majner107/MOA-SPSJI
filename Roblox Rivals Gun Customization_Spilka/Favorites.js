//promenne pro skore
let player_score = 0;
let pocitac_score = 0;

//metoda po nacteni stranky
window.onload = async function() {
    //priprava Indexed DB
    try {
        //inicializace DB
        await initDB();
        //vypis her z historie
        //najdeme div pro vypis historie
        const div = document.getElementById("seznam");
        //z DB nacteme celou historii
        const history = await getAllFavorite();
        //test na pocet prvku
        if(history.length === 0) {
            //smutny vypis
            div.innerText = "Nemate zadne hry v historii";
        } else {
            //mame alespon jednu hru -> budeme vypisovat
            //zacneme seznam
            let seznam = "<ul>";
            //naplnime seznam polozkama
            for(let i = 0; i < history.length; i++) {
                seznam += "<li>" + history[i].Zbran + "</li>";
            }
            //uzavreme seznam
            seznam += "</ul>";
            //slepeny HTML seznam vlozime do divu
            div.innerHTML = seznam;
        }
    } catch(error) {
        console.log("Chyba pri inicializaci, nebo pri cteni z DB");
    }
}

//zkracena verze
async function reset() {
    //zobrazime zresetovane score - ve zkracene verzi to nepotrebuju
    //document.getElementById("score_label").innerText = player_score + " : " + pocitac_score;
    //smazeme vsechny zaznamy v DB
    await deleteAllFavorite();
    //prepiseme div s historii - ve zkracene verzi to nepotrebuju
    //document.getElementById("history_label").innerText = "Nemate zadne hry v historii";
    //ve zkracene verzi refreshnu stranku
    location.reload();
}