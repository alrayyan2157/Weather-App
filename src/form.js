export function createForm(){
    const label = document.createElement("label");
    const inputCity = document.createElement("input");
    const getBtn = document.createElement("button");

    label.textContent = "Enter the City Name";
    label.htmlFor = "cityName";

    inputCity.id = "cityName";
    inputCity.type = "text";

    getBtn.textContent = "Get Weather";
    getBtn.id = "getBtn";
    getBtn.type = "submit";

    const weatherForm = document.getElementById("weatherForm");
    weatherForm.appendChild(label);
    weatherForm.appendChild(inputCity)
    weatherForm.appendChild(getBtn);
}