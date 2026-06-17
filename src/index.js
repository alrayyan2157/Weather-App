import { WeatherInfo } from "./weather.js";

const location = prompt("Enter the location");
const weather1 = new WeatherInfo(location);
await weather1.getData();

console.log([weather1.location, weather1.condition, weather1.temperature]);