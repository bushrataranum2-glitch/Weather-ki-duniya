const apiKey = "1e6a57389c0687e134f26d2efd3294f2";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const date = document.getElementById("date");

const forecastContainer = document.getElementById("forecastContainer");

// Search Button
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});

// Enter Key
cityInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

// Get Weather by City
async function getWeather(city) {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod != 200) {
            alert(data.message);
            return;
        }

        updateWeather(data);

        getForecast(city);

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
}

// Get Weather by Coordinates
async function getWeatherByCoordinates(lat, lon) {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod != 200) return;

        updateWeather(data);

        getForecastByCoordinates(lat, lon);

    } catch (error) {
        console.log(error);
    }
}

// Update Weather UI
function updateWeather(data) {

    cityName.innerHTML = `${data.name}, ${data.sys.country}`;

    temperature.innerHTML = `${Math.round(data.main.temp)}°C`;

   description.innerHTML = data.weather[0].description;

// Change background based on weather
changeBackground(data.weather[0].main);

weatherIcon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    feelsLike.innerHTML =
        `${Math.round(data.main.feels_like)}°C`;

    humidity.innerHTML =
        `${data.main.humidity}%`;

    wind.innerHTML =
        `${data.wind.speed} m/s`;

    pressure.innerHTML =
        `${data.main.pressure} hPa`;

    visibility.innerHTML =
        `${data.visibility / 1000} km`;

    sunrise.innerHTML =
        convertTime(data.sys.sunrise);

    sunset.innerHTML =
        convertTime(data.sys.sunset);

    date.innerHTML =
        new Date().toDateString();
}

// Get Forecast by City
async function getForecast(city) {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        displayForecast(data);

    } catch (error) {
        console.log(error);
    }
}

// Get Forecast by Coordinates
async function getForecastByCoordinates(lat, lon) {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        displayForecast(data);

    } catch (error) {
        console.log(error);
    }
}

// Display Forecast
function displayForecast(data) {

    forecastContainer.innerHTML = "";

    const dailyForecast = {};

    data.list.forEach(item => {

        const day = item.dt_txt.split(" ")[0];

        if (!dailyForecast[day] && item.dt_txt.includes("12:00:00")) {
            dailyForecast[day] = item;
        }

    });

    Object.values(dailyForecast).slice(0, 5).forEach(day => {

        const weekday = new Date(day.dt_txt).toLocaleDateString("en-US", {
            weekday: "short"
        });

        forecastContainer.innerHTML += `
            <div class="forecast-card">
                <p>${weekday}</p>

                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

                <h4>${Math.round(day.main.temp)}°C</h4>
            </div>
        `;
    });
}

// Convert Unix Time
function convertTime(time) {

    return new Date(time * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}

// Current Location
if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(

        (position) => {

            getWeatherByCoordinates(
                position.coords.latitude,
                position.coords.longitude
            );

        },

        () => {

            cityName.innerHTML = "Search for a City";
            description.innerHTML = "Allow location access or search.";

        }

    );

}
function changeBackground(weather) {

    weather = weather.toLowerCase();

    if (weather.includes("clear")) {
        document.body.style.background =
            "linear-gradient(135deg,#f6d365,#fda085)";
    }

    else if (weather.includes("cloud")) {
        document.body.style.background =
            "linear-gradient(135deg,#bdc3c7,#2c3e50)";
    }

    else if (weather.includes("rain")) {
        document.body.style.background =
            "linear-gradient(135deg,#4b79a1,#283e51)";
    }

    else if (weather.includes("thunderstorm")) {
        document.body.style.background =
            "linear-gradient(135deg,#232526,#414345)";
    }

    else if (weather.includes("snow")) {
        document.body.style.background =
            "linear-gradient(135deg,#E6DADA,#274046)";
    }

    else if (
        weather.includes("mist") ||
        weather.includes("fog") ||
        weather.includes("haze")
    ) {
        document.body.style.background =
            "linear-gradient(135deg,#757F9A,#D7DDE8)";
    }

    else {
        document.body.style.background =
            "linear-gradient(135deg,#4facfe,#00f2fe)";
    }
}