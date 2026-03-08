const apiKey = 'c426b14a522948abbd2133322250704'; // Your API Key
const apiUrl = 'http://api.weatherapi.com/v1/current.json';

let isCelsius = true; // To toggle between Celsius and Fahrenheit

document.getElementById('getWeatherBtn').addEventListener('click', getWeather);
document.getElementById('toggleUnitBtn').addEventListener('click', toggleUnit);

async function getWeather() {
  const city = document.getElementById('city').value;
  
  if (!city) {
    alert('Please enter a city');
    return;
  }

  document.getElementById('loading').style.display = 'block'; // Show loading message
  const url = `${apiUrl}?key=${apiKey}&q=${city}&aqi=yes`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    document.getElementById('loading').style.display = 'none'; // Hide loading message

    if (data.error) {
      alert('City not found');
    } else {
      displayWeather(data);
    }
  } catch (error) {
    document.getElementById('loading').style.display = 'none'; // Hide loading message
    alert('Error fetching weather data');
  }
}

function displayWeather(data) {
  document.getElementById('cityName').innerText = `${data.location.name}, ${data.location.country}`;
  
  // Weather Icon
  const weatherIcon = `https:${data.current.condition.icon}`;
  document.getElementById('weatherIcon').innerHTML = `<img src="${weatherIcon}" alt="Weather Icon">`;

  // Temperature
  let temperature = isCelsius ? data.current.temp_c : data.current.temp_f;
  document.getElementById('temp').innerText = `Temperature: ${temperature}°${isCelsius ? 'C' : 'F'}`;

  // Other weather info
  document.getElementById('condition').innerText = `Condition: ${data.current.condition.text}`;
  document.getElementById('humidity').innerText = `Humidity: ${data.current.humidity}%`;
  document.getElementById('wind').innerText = `Wind Speed: ${data.current.wind_kph} km/h`;
  document.getElementById('aqi').innerText = `Air Quality Index: ${data.current.air_quality['us-epa-index']}`;

  // Show weather info
  document.querySelector('.weather-info').style.display = 'block';
}

function toggleUnit() {
  isCelsius = !isCelsius;
  const unitText = isCelsius ? '°F' : '°C';
  document.getElementById('toggleUnitBtn').innerText = unitText;

  // Refresh the displayed temperature with the new unit
  const city = document.getElementById('city').value;
  if (city) {
    getWeather();
  }
}
