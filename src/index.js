import { WeatherInfo } from "./weather.js";
import { createForm } from "./form.js";

createForm();

const inputField = document.getElementById("cityName");
const form = document.getElementById("weatherForm");

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const location = inputField.value.trim();
    if (location){
    const weather1 = new WeatherInfo(location);
    await weather1.getData();
    console.log([weather1.location, weather1.condition, weather1.temperature]);
    } else {
        console.log("Please enter a location first!");
    }
});