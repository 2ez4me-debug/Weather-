// Replace with your OpenWeatherMap API key
const apiKey = "47fb9aca19ca4e68e1fa9354d9f03867";

const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

// Search weather by city name
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeatherByCity(city);
  else alert("Please enter a city name!");
});

// Get weather by current location
locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        getWeatherByLocation(latitude, longitude);
      },
      () => {
        alert("Unable to access your location.");
      }
    );
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});

// Fetch weather by city
async function getWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  fetchWeather(url);
}

// Fetch weather by coordinates
async function getWeatherByLocation(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  fetchWeather(url);
}

// Core fetch function
async function fetchWeather(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found!");
    const data = await response.json();
    showWeather(data);
  } catch (error) {
    alert(error.message);
  }
}

// Display weather data beautifully
function showWeather(data) {
  const weatherType = data.weather[0].main.toLowerCase();
  const iconCode = data.weather[0].icon;

  cityName.textContent = `${data.name}, ${data.sys.country}`;
  description.textContent = data.weather[0].description;
  temp.textContent = `${data.main.temp.toFixed(1)}°C`;
  humidity.textContent = data.main.humidity;
  wind.textContent = (data.wind.speed * 3.6).toFixed(1);
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  weatherInfo.style.display = "block";

  // Background color change
  document.body.className = "";
  if (weatherType.includes("cloud")) document.body.classList.add("cloudy");
  else if (weatherType.includes("rain")) document.body.classList.add("rainy");
  else if (weatherType.includes("clear")) document.body.classList.add("clear");
  else document.body.classList.add("sunny");
}
