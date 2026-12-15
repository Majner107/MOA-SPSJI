// Tento soubor řeší jenom IndexedDB databázi.
// Je to podobné jako u poznámek ze školy.

var DB_NAME = "nerf_konfigurator_db";
var DB_VERSION = 1;
var STORE_NAME = "favorites";

var db = null;

function initDB() {
    return new Promise(function(resolve, reject) {
        var request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = function(event) {
            var database = event.target.result;

            if (!database.objectStoreNames.contains(STORE_NAME)) {
                database.createObjectStore(STORE_NAME, {
                    keyPath: "id",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = function(event) {
            db = event.target.result;
            resolve(db);
        };

        request.onerror = function(event) {
            reject(event.target.error);
        };
    });
}

function addFavorite(primary, secondary) {
    return new Promise(function(resolve, reject) {
        if (primary === "empty" && secondary === "empty") {
            alert("Nejde uložit kombinaci Empty + Empty.");
            resolve(false);
            return;
        }

        var tx = db.transaction(STORE_NAME, "readwrite");
        var store = tx.objectStore(STORE_NAME);

        var zaznam = {
            primary: primary,
            secondary: secondary
        };

        var request = store.add(zaznam);

        request.onsuccess = function() {
            resolve(true);
        };

        request.onerror = function(event) {
            reject(event.target.error);
        };
    });
}

function getAllFavorites() {
    return new Promise(function(resolve, reject) {
        var tx = db.transaction(STORE_NAME, "readonly");
        var store = tx.objectStore(STORE_NAME);
        var request = store.getAll();

        request.onsuccess = function() {
            resolve(request.result);
        };

        request.onerror = function(event) {
            reject(event.target.error);
        };
    });
}

function deleteFavorite(id) {
    return new Promise(function(resolve, reject) {
        var tx = db.transaction(STORE_NAME, "readwrite");
        var store = tx.objectStore(STORE_NAME);
        var request = store.delete(id);

        request.onsuccess = function() {
            resolve(true);
        };

        request.onerror = function(event) {
            reject(event.target.error);
        };
    });
}

// Díky tomuto můžou ostatní soubory používat tyto funkce.
window.initDB = initDB;
window.addFavorite = addFavorite;
window.getAllFavorites = getAllFavorites;
window.deleteFavorite = deleteFavorite;
