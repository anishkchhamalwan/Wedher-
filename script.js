const apiKey = "EnterYours";

document.getElementById("searchBtn").addEventListener("click", getWeather);

function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (city === "") {
    alert("Please enter a city name");
    return;
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
  .then(response =>{
    if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
  })
  .then(data =>{
    displayWeather(data);
  })
  .catch(error =>{
    document.getElementById("weatherResult").innerHTML = `<p style="color:red;">${error.message}</p>`;
  })
}

function displayWeather(data) {
  const temp = data.main.temp;
  const weather = data.weather[0].description;
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  document.getElementById("weatherResult").innerHTML = `
    <h2>${data.name}</h2>
    <img class="weather-icon" src="${icon}" alt="${weather}">
    <p><strong>Temperature:</strong> ${temp} °C</p>
    <p><strong>Condition:</strong> ${weather}</p>
  `;
}

