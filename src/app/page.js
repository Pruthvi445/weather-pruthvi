'use client'
import Input from "./Componets/Input";
import Card from "./Componets/Card";
import Button from "./Componets/Button";
import { WeatherProvider, useWeather } from "./Context/WeatherContext";

const WeatherDashboard = () => {
  const { fetchData } = useWeather();

  return (
    <div className="flex flex-col items-center p-4 min-h-screen w-full bg-amber-400">

      <div className="flex w-full max-w-lg shadow-2xl rounded-xl overflow-hidden mb-8 transform transition-all duration-300 hover:scale-[1.02]">
        <Input />

        <Button
          value="Search"
          onClick={fetchData}
          classNameOverride="bg-red-600 hover:bg-red-700 text-white font-bold px-6"
        />
      </div>

      <Card />

      <Button value="Refresh" onClick={fetchData} />
    </div>
  );
};

export default function Home() {
  return (
    <WeatherProvider>
      <WeatherDashboard />
    </WeatherProvider>
  );
}
