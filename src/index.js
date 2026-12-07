import '@mdi/font/css/materialdesignicons.min.css';
import "./styles.css";

import { loadHome } from './home.js';
import { getCityWeather } from './city.js';
import { loadCityView } from './cityView.js';

function render(element) {
    const content = document.querySelector(".content");
    content.innerHTML = "";
    //pass getCityWeather as a dependency/callback into loadHome
    content.appendChild(element);
}

function initApp() {
    //when search is submitted, fetch data and switch to the city view page
    const handleSearchSubmit = async (city) => {
        try {
            const weatherData = await getCityWeather(city);

            //render new page, passing the data and a way to go back home
            const cityViewElement = loadCityView(weatherData, () => initApp());

            render(cityViewElement);
        } catch (error) {
            console.error("Error fetching weather data: ", error);
        }
    };

    //render home search page initially
    const homeElement = loadHome(handleSearchSubmit);
    render(homeElement);
}

//start app
initApp();
