const baseURL = "http://api.weatherapi.com/v1/current.json?key=091da160dd674a64bec171639252911"

export const getweatherDataForCity = async (city) => {
    try {
        const response = await fetch(`${baseURL}&q=${city}&aqi=no`);

        if (!response.ok) {
            throw new Error(`Weather data fetch failed for ${city}: ${response.statusText}`);
        }

        const data = await response.json();
        
        return data;
    } catch (error) {
        console.error("Error fetching weather data:", error);
        return null; 
    }
};