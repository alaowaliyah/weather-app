async function getWeather() {
  const apiKey = "1622dbe3308ade4e34d825e69e64dae4";
  const city = document.getElementById("city").value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url); 
    const data = await response.json();

    if (data.cod === "404") { 
      document.getElementById("weatherResult").innerHTML = `<p>City not found.</p>`;
    } else { 
      document.getElementById("weatherResult").innerHTML = `
        <h2>${data.name}</h2> 
        <p>${data.weather[0].main}</p> 
        <p>🌡 ${data.main.temp}°C</p> 
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>`; 
        
    }
  } catch (error) {
    console.log("Error:", error);
    document.getElementById("weatherResult").innerHTML = `<p>Unable to retrieve weather data.</p>`;
  } 
}  

getWeather();
