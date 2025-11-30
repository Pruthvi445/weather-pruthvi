"use client";
import React from "react";
import { useWeather } from "../Context/WeatherContext";

const Card = () => {
  const { data } = useWeather();

  if (!data) {
    return (
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg 
      p-8 rounded-3xl text-white w-full max-w-lg mt-6">

        <h1 className="text-2xl font-semibold text-center text-gray-200">
          Weather App 🌤️
        </h1>

        <p className="text-center mt-4 text-gray-400">
          Search any city to see live weather data.
        </p>

        <div className="flex justify-center mt-6">
          <div className="w-24 h-24 bg-white/10 rounded-full animate-pulse"></div>
        </div>

        <h2 className="text-4xl font-semibold text-center mt-6 text-gray-300">
          -- °C
        </h2>

        <p className="text-center text-gray-400 mt-2">Waiting for result...</p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="bg-white/10 p-4 rounded-xl">
            <p className="text-sm text-gray-400">Feels Like</p>
            <p className="text-xl text-gray-300">--</p>
          </div>

          <div className="bg-white/10 p-4 rounded-xl">
            <p className="text-sm text-gray-400">Humidity</p>
            <p className="text-xl text-gray-300">--</p>
          </div>

          <div className="bg-white/10 p-4 rounded-xl">
            <p className="text-sm text-gray-400">Wind</p>
            <p className="text-xl text-gray-300">--</p>
          </div>

          <div className="bg-white/10 p-4 rounded-xl">
            <p className="text-sm text-gray-400">Pressure</p>
            <p className="text-xl text-gray-300">--</p>
          </div>
        </div>
      </div>
    );
  }

  const { location, current } = data;

  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl 
    shadow-blue-500/20 p-8 rounded-3xl text-white w-full max-w-lg mt-6">

      <h1 className="text-3xl font-bold text-center">
        {location.name}, <span className="text-yellow-300">{location.country}</span>
      </h1>

      <p className="text-center text-sm text-gray-300 mt-1">
        {location.localtime}
      </p>

      <div className="flex justify-center mt-6">
        <img
          src={current.condition.icon}
          alt="weather icon"
          className="w-24 h-24 drop-shadow-lg"
        />
      </div>

      <h2 className="text-5xl font-semibold text-center mt-4">
        {current.temp_c}°C
      </h2>

      <p className="text-center text-lg text-blue-200">
        {current.condition.text}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="bg-white/10 p-4 rounded-xl">
          <p className="text-sm text-gray-300">Feels Like</p>
          <p className="text-xl">{current.feelslike_c}°C</p>
        </div>

        <div className="bg-white/10 p-4 rounded-xl">
          <p className="text-sm text-gray-300">Humidity</p>
          <p className="text-xl">{current.humidity}%</p>
        </div>

        <div className="bg-white/10 p-4 rounded-xl">
          <p className="text-sm text-gray-300">Wind</p>
          <p className="text-xl">{current.wind_kph} km/h</p>
        </div>

        <div className="bg-white/10 p-4 rounded-xl">
          <p className="text-sm text-gray-300">Pressure</p>
          <p className="text-xl">{current.pressure_mb} mb</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
