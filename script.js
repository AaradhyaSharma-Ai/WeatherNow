
// 1. Sample weather data

const sampleWeather = {

    current: {
        city: "New Delhi",
        temperature: 32,
        condition: "sunny",
        humidity: 45,
        wind: 12
    },

    daily: [
        { date: "2026-12-28", max: 34, min: 24, condition: "sunny" },
        { date: "2026-12-29", max: 32, min: 23, condition: "cloudy" },
        { date: "2026-12-30", max: 29, min: 22, condition: "rain" },
        { date: "2026-12-31", max: 27, min: 21, condition: "rain" },
        { date: "2027-01-01", max: 33, min: 24, condition: "sunny" },
        { date: "2027-01-02", max: 31, min: 23, condition: "cloudy" },
        { date: "2027-01-03", max: 28, min: 20, condition: "sunny" }
    ]

};


// 2. Temperature unit

let unit = "C";


// 3. Convert Celsius to Fahrenheit

function toFahrenheit(c) {
    return Math.round(c * 9 / 5 + 32);
}


// 4. Get weather emoji

function getWeatherEmoji(condition) {

    const emojis = {
        sunny: "☀️",
        cloudy: "☁️",
        rain: "🌧️"
    };

    return emojis[condition] || "🌤️";
}


// 5. Display temperature

function formatTemperature(c) {

    if (unit === "F") {
        return toFahrenheit(c) + "°F";
    }

    return c + "°C";
}


// 6. Render current weather

function renderCurrent(data) {

    document.getElementById("cityName").textContent =
        data.city;

    document.getElementById("weatherIcon").textContent =
        getWeatherEmoji(data.condition);

    document.getElementById("temperature").textContent =
        formatTemperature(data.temperature);

    document.getElementById("condition").textContent =
        data.condition.toUpperCase();

    document.getElementById("humidity").textContent =
        "💧 Humidity: " + data.humidity + "%";

    document.getElementById("wind").textContent =
        "💨 Wind Speed: " + data.wind + " km/h";

}


// 7. Render seven-day forecast

function renderForecast(days) {

    const container =
        document.getElementById("forecastContainer");

    container.innerHTML = "";

    days.forEach(day => {

        const dayName = new Date(day.date)
            .toLocaleDateString("en-IN", {
                weekday: "short"
            });

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${dayName}</h3>

            <p>${getWeatherEmoji(day.condition)}</p>

            <h3>${formatTemperature(day.max)}</h3>

            <p>${formatTemperature(day.min)}</p>
        `;

        container.appendChild(card);

    });

}


// 8. Render complete dashboard

function renderDashboard() {

    renderCurrent(sampleWeather.current);

    renderForecast(sampleWeather.daily);

}


// 9. Celsius / Fahrenheit toggle

document.getElementById("unitToggle")
    .addEventListener("click", function () {

        unit = unit === "C" ? "F" : "C";

        this.textContent =
            unit === "C" ? "Switch to °F" : "Switch to °C";

        renderDashboard();

    });


// 10. Search city functionality

document.getElementById("searchForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const cityInput =
            document.getElementById("city");

        const city = cityInput.value.trim();

        const message =
            document.getElementById("message");

        if (city === "") {

            message.textContent =
                "Please enter a city name!";

            return;

        }

        message.textContent = "";

        sampleWeather.current.city = city;

        renderCurrent(sampleWeather.current);

        cityInput.value = "";

    });


// 11. Display dashboard on page load

renderDashboard();
