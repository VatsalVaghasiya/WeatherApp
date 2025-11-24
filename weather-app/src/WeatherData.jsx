import React from "react";

const WeatherData = ({ weatherData, forecastData }) => {
  console.log(forecastData, weatherData);
  
  const day = ["Sun", "Mon", "Tue", "Wed", "Thr", "Fri", "Sat"];
  const entries = Object.entries(forecastData);
  const remainingEntries = entries.slice(1);
  const remainingObject = Object.fromEntries(remainingEntries);

  return (
    <div
      style={{
        fontFamily: "Arial",
        background: "#1e293b",
        color: "#ffffff",
        minHeight: "76.1vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      {weatherData && (
        <h1 style={{ marginBottom: "20px" }} className="font-bold">
          🌤️ Weather in {weatherData.name}
        </h1>
      )}

      {weatherData && (
        <div
          style={{
            border: "1px solid #475569",
            borderRadius: "10px",
            padding: "20px",
            background: "#334155",
            minWidth: "300px",
            textAlign: "center",
          }}
        >
          <h2>{`📍${weatherData.name}, ${weatherData.sys.country}`}</h2>
          <div className="justify-center flex"
          >
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt="Weather Icon" className="mb-1"
              style={{ width: "80px", height: "80px" }}
            />
            <p
              style={{ fontSize: "20px", marginRight: "10px", marginBottom: 0 }} className="mt-8"
            >
              {weatherData.weather[0].description}
            </p>
          </div>
          <p>🌡️ Temperature: {weatherData.main.temp} °C</p>
          <p>💧 Humidity: {weatherData.main.humidity} %</p>
          <p>💨 Wind: {weatherData.wind.speed} km/h</p>
          <div className="flex justify-between mt-10">
            {Object.keys(remainingObject).map((date) => {
              const newDate = new Date(date);
              const days = day[newDate.getDay()];
              return (
                <div key={date} className="flex flex-col items-center mx-4">
                  <span className="font-semibold text-lg">{days}</span>
                  <span className="text-lg">
                    {forecastData[date]["avgTemp"]}°C
                  </span>
                  <span className="text-lg">
                    {forecastData[date]["avgHumidity"]}%
                  </span>
                  <span className="text-lg">
                    {forecastData[date]["avgWind"]}km/h
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherData;
