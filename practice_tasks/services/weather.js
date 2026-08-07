
import { fetchWeatherInformation } from "../api/api.js";

export async function getWeatherInformation(cityName){
    const response= await fetchWeatherInformation(cityName);
    return response
}