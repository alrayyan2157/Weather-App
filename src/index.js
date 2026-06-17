const data1 = fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London,UK?key=YOUR_API_KEY");

data1
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
