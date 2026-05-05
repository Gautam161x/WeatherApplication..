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

    let updateInfo = (result) => {
        setWeatherInfo(result);
    };
    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}