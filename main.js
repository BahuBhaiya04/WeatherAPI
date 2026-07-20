console.log("main.js loaded");


//Everything must be a function


// weatherData.current .current_units
let currentData = weatherData.current;
console.log("Current Data is:",currentData);

// current: 
//apparent_temperature: 41.5
// cloud_cover: 100
// interval: 900
// is_day: 1
// precipitation: 0
// rain: 0
// showers: 0
// snowfall: 0
// surface_pressure: 973.6
// temperature_2m: 36.9
// time: "2026-07-19T15:30"
// weather_code: 3
// wind_direction_10m: 279
// wind_gusts_10m: 24.5
// wind_speed_10m: 6




//weatherData.daily .daily_units
let dailyData = weatherData.daily
console.log("Daily Data is:",dailyData);




//weatherData.hourly .hourly_units
let hourlyData = weatherData.hourly
console.log("Hourly Data is:",hourlyData);

