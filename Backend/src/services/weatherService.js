async function getWeatherData(city) {

    // Step 1: Get city coordinates
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const geoResponse = await fetch(geoUrl);

    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found");
    }
    const location = geoData.results.find(
        (place) => place.name.toLowerCase() === city.trim().toLowerCase()
    );
    if(!location) {
        throw new Error("Invalid City Name");
    }
    const latitude = location.latitude;
    const longitude = location.longitude;

    
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,weather_code&timezone=auto`;

    const weatherResponse = await fetch(weatherUrl);

    const weatherData = await weatherResponse.json();

    console.log(weatherData);
    return weatherData;




    

}

module.exports = { getWeatherData };
