export function loadCityView(weatherData, onBackCallback) {
    const container = document.createElement("div");
    container.classList.add("city-view");

    const weatherCard = document.createElement("div");
    weatherCard.classList.add("weather-card");

    const heading = document.createElement("h2");
    heading.textContent = "Weather Details";

    const location = document.createElement("h3");
    location.classList.add("location");
    location.textContent = weatherData.resolvedAddress;

    const infoContainer = document.createElement("div");
    infoContainer.classList.add("city-view-inner");

    const weatherIcon = document.createElement("span");
    weatherIcon.className = "mdi mdi-weather-partly-cloudy";

    const temp = document.createElement("h4");
    temp.classList.add("temperature");
    temp.textContent = `${weatherData.currentConditions.temp}°F`;

    const conditions = document.createElement("p");
    conditions.classList.add("conditions");
    conditions.textContent = `${weatherData.currentConditions.conditions}`;

    infoContainer.appendChild(weatherIcon);
    infoContainer.appendChild(temp);

    weatherCard.appendChild(location);
    weatherCard.appendChild(infoContainer);
    weatherCard.appendChild(conditions);
    container.appendChild(heading);
    container.appendChild(weatherCard);
    return container;
}