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

async function fetchWeather(location) {
    try{
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location},UK?key=YOUR_API_KEY`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error){
        throw error;
    };
}