"use client";

import { createContext, useContext, useState } from "react";
import { getweatherDataForCity } from "../api";

const WeatherContext = createContext(null);

export const useWeather = () => {
  return useContext(WeatherContext);
};

export const WeatherProvider = (props) => {
  const [data, setData] = useState(null);
  const [searchCity, setSearchCity] = useState("");

  const fetchData = async () => {
    if (!searchCity) return;

    const response = await getweatherDataForCity(searchCity);
    setData(response);
  };

  return (
    <WeatherContext.Provider value={{ data, searchCity, setSearchCity, fetchData }}>
      {props.children}
    </WeatherContext.Provider>
  );
};
