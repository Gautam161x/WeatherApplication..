import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";


export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({

        city: "Bihar",
        feelsLike: 44,
        temp: 28.05,
        tempMin: 28.05,
        tempMax: 28.05,
        humidity: 44,
        weather: "haze",
    });

    const [lastUpdated, setLastUpdated] = useState(null);

    let updateInfo = (result) => {
        setWeatherInfo(result);
        setLastUpdated(new Date());
    };
    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Weather App</h1>
            <p>{lastUpdated ? `Last updated: ${lastUpdated.toLocaleTimeString()}` : 'Search for a city to load live weather.'}</p>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}