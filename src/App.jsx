const apiKey = "e25d7a877a602b75ab93c10e56d62d1f";

const btn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const result = document.getElementById("weatherResult");

async function getWeatherByCity(city) {
  if (!city) return;

  result.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();
    displayWeather(data);
  } catch (error) {
    result.innerHTML = "<p>Error fetching data</p>";
  }
}

async function getWeatherByCoords(lat, lon) {
  result.innerHTML = "<p>Getting your location...</p>";

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();
    displayWeather(data);
  } catch (error) {
    result.innerHTML = "<p>Error fetching location data</p>";
  }
}

function displayWeather(data) {
  if (data.cod !== "200") {
    result.innerHTML = "<p>Location not found</p>";
    return;
  }

  const dailyData = data.list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  result.innerHTML = `
    <h2>${data.city.name}, ${data.city.country}</h2>
    <div class="forecast">
      ${dailyData.map(day => `
        <div class="card">
          <p class="date">${new Date(day.dt_txt).toDateString()}</p>
          <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" />
          <p>${day.weather[0].main}</p>
          <p class="temp">${day.main.temp} °C</p>
        </div>
      `).join("")}
    </div>
  `;
}

btn.addEventListener("click", () => {
  const city = document.getElementById("city").value;
  getWeatherByCity(city);
});

locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        getWeatherByCoords(
          position.coords.latitude,
          position.coords.longitude
        );
      },
      () => {
        result.innerHTML = "<p>Location access denied</p>";
      }
    );
  } else {
    result.innerHTML = "<p>Geolocation not supported</p>";
  }
});

window.addEventListener("load", () => {
  getWeatherByCity("Chennai");
});