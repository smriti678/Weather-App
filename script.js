document.addEventListener("DOMContentLoaded", function() {
    const weatherForm = document.getElementById("weatherForm");
    if (weatherForm) {
        weatherForm.addEventListener("submit", function(event) {
            event.preventDefault();
            const searchInput = document.getElementById("searchInput");
            if (searchInput) {
                const city = searchInput.value;
                fetchWeatherData(city);
            } else {
                console.error("Search input element not found");
            }
        });
    } else {
        console.error("Weather form element not found");
    }
    const defaultCity = "Darwin";
    fetchWeatherData(defaultCity); 
});

const mockForecastData = [
    {
        temperature: 24.56,
        humidity: 74.00,
        wind_speed: 5.66,
        description: "Overcast Clouds",
        icon: "04n" // Added icon URL
    },
    {
        temperature: 26.29,
        humidity: 94.00,
        wind_speed: 7.78,
        description: "Clouds",
        icon: "03n"
    },
    {
        temperature: 29.50,
        humidity: 80.00,
        wind_speed: 2.88,
        description: "Broken Clouds",
        icon: "04n"
    },
    {
        temperature: 26.84,
        humidity: 88.00,
        wind_speed: 3.09,
        description: "rain",
        icon: "10d"
    },
    {
        temperature:22.34 ,
        humidity: 70.00,
        wind_speed: 4.56,
        description: "Few Clouds",
        icon: "02d"
    },
    {
        temperature: 29.32,
        humidity: 82.00,
        wind_speed: 4.32,
        description: "Overcast Clouds",
        icon: "04n"
    },
    {
        temperature: 31.51,
        humidity: 76.00,
        wind_speed: 7.2,
        description: "Scattered Clouds",
        icon: "03n"
    }
];

function displayMockForecast(city) {
    const forecastDiv = document.getElementById("forecastDays");
    if (forecastDiv) {
        forecastDiv.innerHTML = "";

        mockForecastData.forEach(forecast => {
            forecastDiv.innerHTML += `
                <div class="day-forecast">
                    <h3>${city}</h3>
                    <p>Temperature: ${forecast.temperature}°C</p>
                    <p>Humidity: ${forecast.humidity}%</p>
                    <p>Wind Speed: ${forecast.wind_speed} km/hr</p>
                    <p>Description: ${forecast.description}</p>
                    <img src="https://openweathermap.org/img/w/${forecast.icon}.png" alt="Weather Icon">
                </div>
            `;
        });
    } else {
        console.error("Forecast days element not found");
    }
}

async function fetchWeatherData(city) {
    try {
        console.log("Fetching weather data for city:", city);

        // Check if weather data for the city is available in localStorage
        const storedWeatherData = JSON.parse(localStorage.getItem('weatherData')) || {};
        const cachedWeatherData = storedWeatherData[city];

        if (cachedWeatherData) {
            console.log("Weather data found in cache for city:", city, cachedWeatherData);

            // Display weather data from cache
            displayWeather(cachedWeatherData);

            // Display mock forecast data for the searched city
            displayMockForecast(city);
        } else {
            // If data is not available in cache, make a network request
            const apiUrl = `http://localhost/weather/data.php?q=${city}`;
            const response = await fetch(apiUrl);
            const weatherData = await response.json();

            if (response.ok) {
                console.log("Weather data found for city:", city, weatherData);

                // Display weather data
                displayWeather(weatherData);

                // Save weather data to local storage
                storedWeatherData[city] = weatherData;
                localStorage.setItem('weatherData', JSON.stringify(storedWeatherData));

                // Display mock forecast data for the searched city
                displayMockForecast(city);
            } else {
                console.error("Error fetching weather data:", weatherData.message);
                alert("Error fetching weather data. Please try again later.");
            }
        }
    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert("An error occurred while fetching weather data. Please try again later.");
    }
}


function displayWeather(data) {
    const weatherCard = document.getElementById("weatherCard");
    if (weatherCard) {
        weatherCard.innerHTML = `
            <div class="mainlocate">
                <div class="weatherIcon">
                    <h1><p id="maintemp">${data.main && data.main.temp ? data.main.temp + "°C" : "N/A"}</p></h1>
                    <h1><p id="locationname">${data.name || "N/A"}</p></h1>
                    <img id="weatherIcon" src="https://openweathermap.org/img/w/${data.weather && data.weather[0] ? data.weather[0].icon : '01d'}.png" alt="weather icon">
                    <h2><p id="partly" class="main4">${data.weather && data.weather[0] ? data.weather[0].description : "N/A"}</p></h2>
                    <br>
                    <h3>Humidity:</h3>
                    <p id="Humidity" class="main4">${data.main && data.main.humidity ? data.main.humidity + "%" : "N/A"}</p>
                    <br>
                    <h3>Wind Speed:</h3>
                    <p id="windspeed" class="main4">${data.wind && data.wind.speed ? data.wind.speed + " m/s" : "N/A"}</p>
                    <br>
                    <h3>Pressure:</h3>
                    <p id="pressure" class="main4">${data.main && data.main.pressure ? data.main.pressure + " hPa" : "N/A"}</p>
                    <br>
                </div>
            </div>
        `;
    } else {
        console.error("Weather card element not found");
    }
}

