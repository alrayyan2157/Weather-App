import { WeatherInfo } from "./weather.js";
import { createForm } from "./form.js";
import { createInfo } from "./infoUI.js";
import "./styles.css";

createForm();

const inputField = document.getElementById("cityName");
const form = document.getElementById("weatherForm");

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const location = inputField.value.trim();
    if (location){
    const weather1 = new WeatherInfo(location);
    await weather1.getData();
    createInfo(weather1.location, weather1.temperature, weather1.condition);
    } else {
        console.log("Please enter a location first!");
    }
});