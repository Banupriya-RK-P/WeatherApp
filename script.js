const api_key = "60a35c0036c47f82c8b30a6bab955c18";
const city_name = document.querySelector("#city_name");
const search_button = document.querySelector("#search_button")
const display_weather = document.querySelector("#display_weather")
const temp_data = document.querySelector("#temp_data")
const humidity_data = document.querySelector("#humidity_data")
const wind_data = document.querySelector("#wind_data")
const error_msg = document.querySelector("#error_msg")
const city_display = document.querySelector("#city_display")

search_button.addEventListener("click",()=>{
    const city = city_name.value.trim()
    if(city_name!==""){
        getWeather(city)
    }
    else{
        alert("Enter valid city name")
    }
})

async function getWeather(city) {
    try {
        const response = await fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`);
        if(!response.ok){
            throw new Error("City Not found");
        }
        const data = await response.json()
        displayWeather(data)
    } catch (error) {
        showError(error.message)
    }
}

function displayWeather(data) {
    error_msg.textContent=""
    display_weather.classList.remove("hidden")
    city_display.textContent = "City :" + " " + data.name
    temp_data.textContent = `Temparature :${data.main.temp}°C`
    humidity_data.textContent=`Humidity : ${data.main.humidity}%`
    wind_data.textContent = `Wind : ${data.wind.speed} km/h`;

}

function showError(message) {
  display_weather.classList.add("hidden");
  error_msg.textContent = message;
}
























