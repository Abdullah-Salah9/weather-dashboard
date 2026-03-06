const apiKey = '5755638beca181343716b2d5488dd25f';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const citiesContainer = document.getElementById('cities-container');
const loading = document.getElementById('loading');

async function getCurrentWeather(city) {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);
    const data = await res.json();

    return data
}

async function getForecast(city) {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`);
    const data = await res.json();

    return data
}

function renderCity(current, forecast){
    const icon = current.weather[0].icon;

    const card = document.createElement('div');
    card.classList.add('city-card');

    const forecastDays = forecast.list.filter(item => item.dt_txt.includes('12:00:00')).slice(0,3);

    card.innerHTML = `
        <div class="city-header">
            <h2>${current.name}</h2>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
        </div>

        <p class="temp">${Math.round(current.main.temp)}°C</p>

        <div class="forecast">
            ${forecastDays.map(day => {
                const dayData = forecast.list.filter(item => item.dt_txt.includes(day.dt_txt.split(' ')[0]));
                const temps = dayData.map(t => t.main.temp);
                const maxTemp = Math.round(Math.max(...temps));
                const minTemp = Math.round(Math.min(...temps));
                return  `
                    <div class="day">
                        <p>${new Date(day.dt_txt).toLocaleDateString("en-US",{weekday:"short"})}</p>
                        <p>Max: ${maxTemp}°C</p>
                        <p>Min: ${minTemp}°C</p>
                    </div>
                `;
            }).join("")}
        </div>
    `;

    citiesContainer.appendChild(card);
}

async function addCity(city) {
    loading.classList.remove('hidden');

    const currentWeather = await getCurrentWeather(city);
    const forecast = await getForecast(city);

    loading.classList.add('hidden');

    if (currentWeather.cod !== 200 ) {
        alert('city not found');
        return;
    }

    renderCity(currentWeather, forecast);
}

searchBtn.addEventListener('click', ()=>{
    const city = cityInput.value.trim();

    if (city ==="") {
        return
    }

    addCity(city);

    cityInput.value ='';
});

const defaultCities = ['Cairo', 'Giza' , 'Aswan'];

defaultCities.forEach(city => {
    addCity(city);
});