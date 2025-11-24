import React, { useState } from "react";
import WeatherData from "./WeatherData";

const API_KEY = "e12ebc5dbe332a84c852884fbf8765cc";

const App = () => {
  const [text, setText] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);

  const fetchWeatherData = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      setWeatherData(data);
    } catch(error) {
      console.log("Error fetching data", error);
    }
    fetchForecastData();
  };

  const fetchForecastData = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${text}&appid=${API_KEY}&units=metric`
      );
      const dataForeCast = await res.json();
      const dateList = dataForeCast["list"];
      const selectedDateData = dateList.reduce((acc, item) => {
        const date = item.dt_txt.split(" ")[0];
        if (!acc[date]) {
          acc[date] = [];
        }
        acc[date].push([item.main, item.weather[0], item.wind]);
        return acc;
      }, {});

      let avgData = {};
      Object.keys(selectedDateData).map((date) => {
        const x = selectedDateData[date];
        let temp = 0;
        let wind = 0;
        let humidity = 0;
        x.map((y) => {
          temp += y[0]["temp"];
          humidity += y[0]["humidity"];
          wind += y[2]["speed"];
        });

        const avgTemp = (temp / x.length).toFixed(2);
        const avgHumidity = (humidity / x.length).toFixed(2);
        const avgWind = (wind / x.length).toFixed(2);
        if (!avgData[date]) {
          avgData[date] = {};
        }

        avgData[date]["avgTemp"] = avgTemp;
        avgData[date]["avgHumidity"] = avgHumidity;
        avgData[date]["avgWind"] = avgWind;
      });
      setForecastData(avgData);
    } catch(error) {
      console.log("Error fetching data", error);
    }
  };

  function handleKey(e){
    if(e.key === "Enter"){
      fetchWeatherData()
    }
  }

  return (
    <>
      <div className="text-white h-screen bg-gray-800 text-center">
        <div className="text-white text-center p-3 text-2xl font-sans font-bold">
          Weather App
        </div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Enter City"
          className="mt-10 mr-3.5 p-2 py-4.5 text-white pl-3 rounded-md h-12 w-80 border border-gray-700"
        />
        <button
          onClick={fetchWeatherData}
          type="button"
          className="text-gray-900 h-11 w-30 hover:text-white border border-gray-800 hover:bg-gray-900 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-gray-600 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-800"
        >
          Search
        </button>
        {weatherData &&
          forecastData &&
          (weatherData.cod === 200 ? (
            <WeatherData
              weatherData={weatherData}
              forecastData={forecastData}
            />
          ) : (
            <h1 className="mt-3">City Not Found</h1>
          ))}
      </div>
    </>
  );
};

export default App;
