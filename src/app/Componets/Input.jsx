"use client";

import React from "react";
import { useWeather } from "../Context/WeatherContext";

const Input = () => {
  const { searchCity, setSearchCity } = useWeather();
    
  return (
    <input
      className="input-field flex-grow rounded-r-none border-r-0"
      placeholder="Enter city"
      value={searchCity}
      onChange={(e) => setSearchCity(e.target.value)}
    />
  );
};

export default Input;