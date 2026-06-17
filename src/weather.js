async function fetchWeather(location) {
    try{
        const apiKey = process.env.WEATHER_API_KEY;
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${apiKey}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error){
        throw error;
    };
}

export class WeatherInfo{
    constructor(location){
        this.location = location;
        this.temperature = null;
        this.condition = "";
    }

    async getData(){
        try{
        const data = await fetchWeather(this.location);
        this.temperature = data["days"][0]["temp"];
        this.condition = data["days"][0]["conditions"];
        } catch(error){
            console.error("Undable to update weather");
            
        }
    }
}