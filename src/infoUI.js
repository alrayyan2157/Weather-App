export function createInfo(location, temp, condition){
    const container = document.getElementById("output");

    const details = document.createElement("div");
    details.id = "details"

    const city = document.createElement("h2");
    city.textContent = location;
    city.id = "location";

    const tempInfo = document.createElement("p");
    tempInfo.textContent = `Temperature: ${temp}`;
    tempInfo.id = "temp";
    
    const conditionInfo = document.createElement("p");
    conditionInfo.textContent = condition;
    conditionInfo.id = "condition";

    details.append(city,tempInfo,conditionInfo);
    container.appendChild(details);
}