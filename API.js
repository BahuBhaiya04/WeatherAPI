// acc kownaz@gmail.com
// pass MuditSingh2004
// user MuditSinghhh
console.log("API.js loaded");


const YOUR_API_KEY = '76c6cf4213ab0fdec55bf393704c8a22';
//====================Location Coordinates===============\\
let cityName = prompt("enter city name");
let geoCodeApi = `http://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${YOUR_API_KEY}`
let latitude, longitude, weatherData;
fetch(geoCodeApi)
    .then((response)=>{
        if (!response.ok) 
            throw response;

        return response.json();
    })

    .then((jsonFile)=>{
        latitude = jsonFile[0].lat;
        longitude = jsonFile[0].lon;
        const WeatherApi = `https://api.openweathermap.org/data/4.0/onecall/current?lat=${latitude}&lon=${longitude}&appid=${YOUR_API_KEY}`;
        return fetch(WeatherApi)
    })

    .then((response)=>{
        if (!response.ok)
            throw response;
        console.log(response);
        return response.json();
    })

    .then(jsonFile => {
        weatherData = jsonFile;
        console.log(weatherData);
    })

    .catch((e)=>{
        e.text().then((en)=>{console.log(en);
        })
        // console.log("ERRORR:",e);
    });