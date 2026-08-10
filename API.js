// acc kownaz@gmail.com
// pass MuditSingh2004
// user MuditSinghhh
console.log("API.js loaded");

const DEVMODE = true;
const YOUR_API_KEY = '76c6cf4213ab0fdec55bf393704c8a22';


console.log("GeoApiFile          ",JSON.parse(localStorage.getItem("GeoApiFile")));
console.log("WeatherApiFile      ",JSON.parse(localStorage.getItem("WeatherApiFile")));





//====================Location Coordinates===============\\
let latitude, longitude, weatherData;

function getGeoData() {
//=====DEvelopement===============================================================\\
    if (DEVMODE) {
        let data = JSON.parse(localStorage.getItem("GeoApiFile"));
        return Promise.resolve(data)
    }
//===========================================================================\\
    let cityName = prompt("enter city name");
    const geoCodeApi = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`

    return fetch(geoCodeApi)
        .then((response)=>{
            
            if (!response.ok) {
                throw response;
            }
            
            return response.json();
        })
}


getGeoData()
    .then((jsonFile)=>{
//=====DEvelopement=================================================================\\
        if (DEVMODE) {
            return Promise.resolve(JSON.parse(localStorage.getItem("WeatherApiFile")))
        }
//==================================================================================\\
        
localStorage.setItem(
            "GeoApiFile",
            JSON.stringify(jsonFile)
        );

        longitude = jsonFile.results[0].longitude;
        latitude = jsonFile.results[0].latitude;

        const WeatherApi =`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,precipitation_probability_max,uv_index_max&hourly=temperature_2m,precipitation,wind_speed_10m,surface_pressure,visibility,wind_gusts_10m,wind_direction_10m,precipitation_probability&current=relative_humidity_2m,temperature_2m,apparent_temperature,is_day,weather_code,cloud_cover,surface_pressure,precipitation,rain,showers,snowfall,wind_speed_10m,wind_direction_10m,wind_gusts_10m&timezone=auto&past_days=3`;
        
        return fetch(WeatherApi)
    })

    .then((response)=>{
        if (!DEVMODE) {
            if (!response.ok)
            throw response;

        return response.json();
        }
//=====DEvelopement=================================================================\\
//Skip this .this() in dev
        return Promise.resolve(response);
//==================================================================================\\
    })

    .then(jsonFile => {
//=====DEvelopement=================================================================\\
        if (DEVMODE) {
            return weatherData = jsonFile;
        }
//==================================================================================\\
        weatherData = jsonFile;

        console.log("ExtractionDone:",weatherData);
        localStorage.setItem(
            "WeatherApiFile",
            JSON.stringify(weatherData)
        );
        
    })

    .catch((e)=>{
        console.log("ERROR",e);
        // e.text().then((en)=>{console.log(en);
        // })
        // console.log("ERRORR:",e);
    });


