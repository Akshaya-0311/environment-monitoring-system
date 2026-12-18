const express = require("express");
const cors = require("cors");
const { getWeatherData } = require("./services/weatherService");
const db = require("./config/db");
const app = express();
app.use(cors());
const PORT = 5000;
app.get("/api/weather",async(req,res) => {
    const city = req.query.city;
    
    if(!city) {
        return res.status(400).json({
            error: "Please provide a city name"
            
        });
    }
    
    try {
        const weatherData = await getWeatherData(city);

        const current = weatherData.current;

        const sql = `
            INSERT INTO weather_readings
            (city, latitude, longitude, temperature, humidity,
            wind_speed, wind_direction, weather_code)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            city,
            weatherData.latitude,
            weatherData.longitude,
            current.temperature_2m,
            current.relative_humidity_2m,
            current.wind_speed_10m,
            current.wind_direction_10m,
            current.weather_code
        ];

        db.query(sql, values, (err, result) => {
            if (err) {
                console.error("Database insert failed:", err.message);
                return res.status(500).json({
                    error: "Failed to save weather data"
                });
            }

            res.json({
                message: "Weather data fetched and saved successfully",
                id: result.insertId,
                city: city,
                coordinates: {
                    latitude: weatherData.latitude,
                    longitude: weatherData.longitude
                },
                weather: current
            });
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }

    
});
app.listen(PORT,() => {
    console.log(`Server running at http://localhost:${PORT}`);
});
