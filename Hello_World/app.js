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

function sayHello() {

    if(document.getElementById("hello").innerText === "Hello world") {
        document.getElementById("hello").innerText = "Ahoj světe"
    } else {
        document.getElementById("hello").innerText = "Hello world"
    } 
}