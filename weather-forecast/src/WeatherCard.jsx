function WeatherCard(props) {
    return (
        <div>
            <h2>{props.city}</h2>
            <p>{props.temp}</p>
            <p>{props.description}</p>
            <img src={`https://openweathermap.org/img/wn/${props.icon}@2x.png`}></img>
            <p>{props.humidity}</p>
        </div>
    )
}

export default WeatherCard