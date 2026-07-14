const apiKey = "b7e085016f309ec1a470cf27f52b1587";

// Update the current date
function updateDate() {
  const options = { weekday: "long", month: "long", day: "numeric" };
  const today = new Date();
  document.getElementById("date-display").innerText = today.toLocaleDateString(
    "en-US",
    options,
  );
}

// Fetch weather data when the user clicks search
async function searchCity() {
  const city = document.getElementById("city-input").value;
  if (!city) return;

  try {
    // Fetch current weather data from OpenWeatherMap
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    // Update the DOM with real data
    document.getElementById("city-display").innerText =
      `${data.name}, ${data.sys.country}`;
    document.getElementById("main-temp").innerText =
      `${Math.round(data.main.temp)}°`;
    document.getElementById("main-desc").innerText =
      data.weather[0].description;

    document.getElementById("humidity-display").innerText =
      `${data.main.humidity}%`;

    // Convert wind speed from m/s to km/h
    const windKmh = Math.round(data.wind.speed * 3.6);
    document.getElementById("wind-display").innerText = `${windKmh} km/h`;

    document.getElementById("pressure-display").innerText =
      `${data.main.pressure} hPa`;

    // Convert visibility from meters to km
    const visibilityKm = (data.visibility / 1000).toFixed(1);
    document.getElementById("visibility-display").innerText =
      `${visibilityKm} km`;
  } catch (error) {
    alert("City not found. Please check your spelling and try again.");
    console.error(error);
  }
}

// Trigger search if user presses "Enter" key in the input field
document
  .getElementById("city-input")
  .addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      searchCity();
    }
  });

// Initialize date on load
updateDate();
