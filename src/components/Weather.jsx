import  { useRef, useState,useEffect } from "react";

import SearchIcon from "../assets/search.png";
import ClearIcon from "../assets/clear.png";
import ClearnIcon from "../assets/clear moon.png";
import CloudIcon from "../assets/cloud.png";
import CloudnIcon from "../assets/cloudnight.png";
import CloudscatterdIcon from "../assets/cloudscatterd.png";
import HumidityIcon from "../assets/humidity.png";
import RainIcon from "../assets/rain.png";
import SnowIcon from "../assets/snow.png";
import WindIcon from "../assets/Wind.png";
import ThunderIcon from "../assets/thunder.png";
import MistIcon from "../assets/mist.png";
import RainNightIcon from "../assets/rainnight.png";
import ThundernIcon from "../assets/thundernight.png";

function Weather() {

  const inputRef = useRef();

  const [weatherData, setWeatherData] = useState(false);
  const allIcons = {
  "01d": ClearIcon,
  "01n": ClearnIcon,

  "02d": CloudIcon,
  "02n": CloudnIcon,

  "03d": CloudscatterdIcon,
  "03n": CloudscatterdIcon,

  "04d": CloudscatterdIcon,
  "04n": CloudscatterdIcon,

  "09d": RainIcon,
  "09n": RainIcon,

  "10d": RainIcon,
  "10n": RainNightIcon,

  "11d": ThunderIcon,
  "11n": ThundernIcon,

  "13d": SnowIcon,
  "13n": SnowIcon,

  "50d": MistIcon,
  "50n": MistIcon,
};


  const search = async (city) => {
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(data)
      const icon = allIcons[data.weather[0].icon] ||  ClearIcon;
      setWeatherData({
        humidity : data.main.humidity,
        windSpeed : data.wind.speed,
        temperature : Math.floor(data.main.temp),
        location : data.name,
        icon : icon
        
      })
    } catch (error) {

      setWeatherData(false);
      console.error("Error fetching weather data:",);
    }
  }

  useEffect(() => {
    search("Indore");

  }, []);

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-400 to-purple-600">
      <div className="bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl w-96">

        <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-md">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search city"
            className="flex-1 outline-none text-gray-700 placeholder-gray-400"
          />
          <img
            src={SearchIcon}
            alt="Search Icon"
            className="w-4 h-4 cursor-pointer"
            onClick={() => search(inputRef.current.value)}
          />
        </div>

        {weatherData ? (
          <div className="flex flex-col items-center mt-6">
            <img src={weatherData.icon}
             alt="Weather Icon"
             className="w-36 h-36 mt-6"
             />
            <p className="text-white text-7xl font-bold mt-4">{weatherData.temperature}°C</p>
            <p className="text-white text-2xl mt-1">{weatherData.location}</p>
          </div>
        ) : (
          <p className="text-white text-center mt-6">Loading...</p>
        )}

        {weatherData && (
          <div className="flex justify-around mt-6 space-x-10 text-white">
            <div className="flex flex-col items-center p-4">
              <img src={WindIcon} alt="Wind Icon" className="h-16 w-16"/>
              <p className="text-white text-2xl">{weatherData.windSpeed} km/h</p>
              <p>Wind</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <img src={HumidityIcon} alt="Humidity Icon" className="h-16 w-16"/>
              <p className="text-white text-2xl">{weatherData.humidity}%</p>
              <p>Humidity</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;

