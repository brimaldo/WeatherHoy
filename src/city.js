
export async function getCityWeather(city) {
    //url of API (key if needed has to be at the end)
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}`;

    //await fetch response (function has to be async to use await)
    const response = await fetch(url);

    //check for errors and throw error message accordingly
    if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
    }
      
    //await response.json() to get actual data
    const data = await response.json();
    return data;
}
