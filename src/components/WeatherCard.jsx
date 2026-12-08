function getWeatherDescription(code) {
  if (code === 0) return "Céu limpo";
  if ([1, 2, 3].includes(code)) return "Parcialmente nublado";
  if ([45, 48].includes(code)) return "Neblina";
  if ([51, 53, 55, 61, 63, 65].includes(code)) return "Chuva";
  if ([71, 73, 75].includes(code)) return "Neve";
  if ([95, 96, 99].includes(code)) return "Tempestade";
  return "Condição variável";
}

export function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <article className="weather-card">
      <header>
        <h2>
          {weather.city}, {weather.country}
        </h2>
        <p>{getWeatherDescription(weather.weatherCode)}</p>
      </header>

      <div className="temperature-box">
        <span className="temp-value">{weather.temperature}°C</span>
        <span className="feels-like">Sensação de {weather.feelsLike}°C</span>
      </div>

      <dl className="weather-details">
        <div>
          <dt>Umidade</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Vento</dt>
          <dd>{weather.windSpeed} km/h</dd>
        </div>
      </dl>
    </article>
  );
}