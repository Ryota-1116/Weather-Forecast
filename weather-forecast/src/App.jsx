import { useState } from 'react'
import WeatherCard from './WeatherCard'

function App() {
    const [city, setCity] = useState('')
    const [weather, setWeather] = useState(null)
    const [error, setError] = useState('')

    function search(){
    if(city === "") return;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=72b4b76f62f97bbbd768e95cae8a4060&units=metric`)
    .then(res => res.json())
    .then(data => {
      if(data.cod !== 200){
        setWeather(null)
        setError('都市が見つかりませんでした。')
        } else {
          setWeather({
          city: data.name,
          temp: `${(data.main.temp).toFixed(1)}℃`,
          description: data.weather[0].description,
          icon: data.weather[0].icon,
          humidity: `${data.main.humidity}%`
          })
          setError('')
        }
        setCity('')
      })
    }

    return (
        <div>
            <h1>Weather App</h1>
            <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && search()}
            />
            <button className="btn" onClick={search}>Search</button>
            {weather && (
              <WeatherCard 
              city={weather.city} 
              temp={weather.temp} 
              description={weather.description} 
              icon={weather.icon} 
              humidity={weather.humidity}
              />
            )}
            {error && <p>{error}</p>}
        </div>
    )
}

export default App