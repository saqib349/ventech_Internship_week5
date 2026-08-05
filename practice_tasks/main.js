

import { getWeatherInformation } from "./services/weather.js";

function getInformation(){
    const cityNameInput=document.getElementById("cityNameInput")
    const searchButton= document.getElementById("searchButton")
    const card=document.querySelector(".card")
    const showError = document.querySelector(".error")
    const loading=document.querySelector(".loading")


    searchButton.addEventListener("click", async ()=>{
        console.log("in button listener")
        const name1= cityNameInput.value
        try{
            card.classList.add("d-none")
            showError.classList.add("d-none")
            loading.classList.remove("d-none")
            const response= await getWeatherInformation(name1)
            console.log(response)
            const {time,temperature_2m,weather_code,wind_speed_10m}=response
            showWeatherCard(time,temperature_2m,weather_code,wind_speed_10m,name1)
            card.classList.remove("d-none")
            showError.classList.add("d-none")
            cityNameInput.value="";
        }
        catch(error){
            card.classList.add("d-none")
            showError.classList.remove("d-none")
            showError.innerHTML=`error ${error.message}`;
        }
        finally{
            loading.classList.add("d-none")
        }
    })
}

function showWeatherCard(time,temperature_2m,weather_code,wind_speed_10m,name){

    const card_img=document.querySelector(".card-img")
    const headings=document.querySelector(".headings")
    const temprature=document.querySelector(".temperature")
    
    const wind=document.querySelector(".wind")
    const timeTag=document.querySelector(".time")
    const clouds= document.querySelector(".clouds")
    headings.getElementsByTagName("h3")[0].innerHTML=`📍${name}`
    headings.getElementsByTagName("h1")[0].innerHTML=`${temperature_2m}°C` 

    if (weather_code === 0) {
    headings.getElementsByTagName("h4")[0].innerHTML=`Mostly sunny ☀️`
    card_img.src = "../images/sunny.jpg";
    clouds.getElementsByTagName("strong")[0].innerHTML=`10%`
    }
    else if (weather_code <= 3) {
    headings.getElementsByTagName("h4")[0].innerHTML=`Mostly cloudy ⛅`
    card_img.src = "../images/cloudy.jpg";
    clouds.getElementsByTagName("strong")[0].innerHTML=`30%`
    }
    else if (weather_code >= 51 && weather_code <= 67) {
    headings.getElementsByTagName("h4")[0].innerHTML=`Mostly rainy 🌦`
    card_img.src = "../images/rain.jpg";
    clouds.getElementsByTagName("strong")[0].innerHTML=`60%`
    }
    else if (weather_code >= 71 && weather_code <= 77) {
    headings.getElementsByTagName("h4")[0].innerHTML=`Mostly snow ❄`
    card_img.src = "../images/snow.jpg";
    clouds.getElementsByTagName("strong")[0].innerHTML=`80%`
    }

    else{
        headings.getElementsByTagName("h4")[0].innerHTML=`voilent rain showers ⛈`
        card_img.src = "../images/voilent.jpg";
        clouds.getElementsByTagName("strong")[0].innerHTML=`100%`
    }


    temprature.getElementsByTagName("strong")[0].innerHTML=`${temperature_2m}°C`
    wind.getElementsByTagName("strong")[0].innerHTML=`${wind_speed_10m} km/h`
    timeTag.getElementsByTagName("strong")[0].innerHTML=`${time} s`
    

}

const card_img = document.querySelector(".card-img");



getInformation()

