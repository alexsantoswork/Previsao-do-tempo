export async function fetchWeatherByCity(city) {
  const cleanCity = city.trim();
  if (!cleanCity) {
    throw new Error("Digite o nome de uma cidade para buscar.");
  }

  // 1. Geocoding: converte nome da cidade em latitude e longitude
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    cleanCity
  )}&count=1&language=pt&format=json`;

  const geoResponse = await fetch(geoUrl);
  if (!geoResponse.ok) {
    throw new Error("Erro ao consultar a localização da cidade.");
  }

  const geoData = await geoResponse.json();
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Cidade não encontrada. Verifique o nome e tente novamente.");
  }

  const { name, country, latitude, longitude } = geoData.results[0];

  // 2. Clima atual a partir das coordenadas
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

  const weatherResponse = await fetch(weatherUrl);
  if (!weatherResponse.ok) {
    throw new Error("Erro ao buscar os dados do clima.");
  }

  const weatherData = await weatherResponse.json();

  return {
    city: name,
    country,
    temperature: Math.round(weatherData.current.temperature_2m),
    feelsLike: Math.round(weatherData.current.apparent_temperature),
    humidity: weatherData.current.relative_humidity_2m,
    windSpeed: Math.round(weatherData.current.wind_speed_10m),
    weatherCode: weatherData.current.weather_code,
  };
}