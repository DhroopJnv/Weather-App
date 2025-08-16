
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';
function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelslike: 24.25,
        temp: 25.23,
        tempMin: 25.02,
        tempMax: 25.72,
        humidity: 47,
        weather: "haze",
        wind: 3.05,
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (  
        <>
        <h1>Weather App by Me!</h1>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
        </>
    );
}

export default WeatherApp;