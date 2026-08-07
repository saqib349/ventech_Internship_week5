const getCityName= "https://geocoding-api.open-meteo.com/v1/search?"
const getWeather= "https://api.open-meteo.com/v1/forecast?"

export async function fetchCityName(name){
    const response= await fetch(getCityName+`name=${name}&count=1`)
    if (!response.ok){
        throw new Error(`http response during fetch City Name : ${response.status}`)
    }
    const data=await response.json()
    const {latitude,longitude}=data.results[0]
    return {latitude,longitude}

}

export async function fetchWeatherInformation(name){
    const {latitude,longitude}=await fetchCityName(name)
    const response=await fetch(getWeather+`latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m`)
    console.log(response)
    if (!response.ok){
        throw new Error((`http response during fetch weather information : ${response.status}`))
    }
    const data=await response.json()
    const {time,temperature_2m,weather_code,wind_speed_10m}=data.current
    return {
        time,temperature_2m,weather_code,wind_speed_10m
    }

}