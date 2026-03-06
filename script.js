const apiKey = "9134277fb3eaa6f0a4c62db7138c263a";

const searchBtn = document.getElementById("searchBtn");

const cityInput = document.getElementById("cityInput");

const city = document.getElementById("city");

const temp = document.getElementById("temp");

const desc = document.getElementById("desc");

const humidity = document.getElementById("humidity");

const wind = document.getElementById("wind");

const icon = document.getElementById("icon");

const weatherCard = document.getElementById("weatherCard");

const error = document.getElementById("error");

searchBtn.addEventListener("click", getWeather);

async function getWeather(){

const cityName = cityInput.value;

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

try{

const response = await fetch(url);

if(!response.ok){

throw new Error("City not found");

}

const data = await response.json();

city.innerText = data.name;

temp.innerText = `Temperature: ${data.main.temp} °C`;

desc.innerText = `Condition: ${data.weather[0].description}`;

humidity.innerText = `Humidity: ${data.main.humidity}%`;

wind.innerText = `Wind Speed: ${data.wind.speed} m/s`;

const iconCode = data.weather[0].icon;

icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

weatherCard.style.display = "block";

error.innerText="";

}

catch(err){

error.innerText = err.message;

weatherCard.style.display="none";

}

}