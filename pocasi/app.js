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

const API_KLIC = ef4dab04b610b4fc6318e3a5a222fdbd

if("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            console.log("lat: " + latitude + ", lon: " + longitude);

            getTempCords(longitude, latitude, "mesto");
        }, (error) => {
            console.log("error pri zjistovani souradnic");
        }
    )
} else {
    console.log("Geoloaction neni k dispozivci");
}

function getTempCords(lon, lat, div_id){

    

    

        const div = document.getElementById(div_id);

        fetch("https://api.openweathermap.org/data/2.5/weather?lat=" + lat + "&lon" + lon + "&appid=" + API_KLIC +"&units=metric&lang=cs")
        .then(Response => Response.json())
        .then(data => {



            if(data.cod === 200){
                const temp = data.main.temp;
                const press = data.main.pressure;
                const hum = data.main.humidity;
                const sunrise = data.sys.sunrise;
                const sunset = data.sys.sunset;
                const icon = data.weathe[0].icon;
                const city = data.name;

                const sunrise_date = new Date(sunrise * 1000);
                const sunset_date = new Date(sunset * 1000);

                div.innerHTML = "<h3>" + city + "</h3>";
                div.innerHTML += "<p> <img src='https://openweathermap.org/img/wn/"+ icon + ".png' /></p>";
                div.innerHTML +="<p>Teplota: " + temp + "°C</p>";
                div.innerHTML +="<p>Tlak: " + press + "°hPa</p>";
                div.innerHTML +="<p>Vlhkost: " + hum + "%</p>";
                div.innerHTML +="<p>Vychod slunce: " + sunrise_date + "%</p>";
                div.innerHTML +="<p>Zapad slunce: " + sunset_date + "%</p>";


                





            } else {
                div.innerHTML = "<p>Error " + data.cod + ": " + data.message + "</p>";
            }

        })
        .catch(error => {
            //ERRROR
            div.innerHTML = "<p>Nejsi online</p>";

        });
}
       






function getTemp(city, div_id){

    const div = document.getElementById(div_id);

    if(city !== "") {

        fetch("https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + API_KLIC +"&units=metric&lang=cs")
        .then(Response => Response.json())
        .then(data => {

            if(data.cod === 200){
                const temp = data.main.temp;
                const press = data.main.pressure;
                const hum = data.main.humidity;
                const sunrise = data.sys.sunrise;
                const sunset = data.sys.sunset;
                const icon = data.weathe[0].icon;

                const sunrise_date = new Date(sunrise * 1000);
                const sunset_date = new Date(sunset * 1000);

                div.innerHTML = "<h3>" + city + "</h3>";
                div.innerHTML += "<p> <img src='https://openweathermap.org/img/wn/"+ icon + ".png' /></p>";
                div.innerHTML +="<p>Teplota: " + temp + "°C</p>";
                div.innerHTML +="<p>Tlak: " + press + "°hPa</p>";
                div.innerHTML +="<p>Vlhkost: " + hum + "%</p>";
                div.innerHTML +="<p>Vychod slunce: " + sunrise_date + "%</p>";
                div.innerHTML +="<p>Zapad slunce: " + sunset_date + "%</p>";


                





            } else {
                div.innerHTML = "<p>Error " + data.cod + ": " + data.message + "</p>";
            }

        })
        .catch(error => {
            //ERRROR
            div.innerHTML = "<p>Nejsi online</p>";

        });


    }else{
        div.innerHTML = "Zadej jmeno mesta";
    }

}



function getTemperature() {   

    const city = document.getElementById("input_city").value;

    getTemp(city, "mesto");
}