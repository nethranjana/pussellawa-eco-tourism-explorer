(() => {
  const panel = document.getElementById('weatherPanel');
  if (!panel) return;

  const $ = (id) => document.getElementById(id);
  const latitude = 7.0741336742;
  const longitude = 80.6654975592;
  const timezone = 'Asia/Colombo';
  const descriptions = (code) => {
    if (code === 0) return ['Clear', 'sun', '☀'];
    if (code === 1) return ['Mostly clear', 'sun', '☀'];
    if (code === 2) return ['Partly cloudy', 'cloud', '⛅'];
    if (code === 3) return ['Overcast', 'cloud', '☁'];
    if (code === 45 || code === 48) return ['Misty', 'cloud', '≋'];
    if (code >= 51 && code <= 57) return ['Drizzle', 'rain', '☂'];
    if (code >= 61 && code <= 67) return ['Rain', 'rain', '☂'];
    if (code >= 71 && code <= 77) return ['Wintry showers', 'rain', '☂'];
    if (code >= 80 && code <= 82) return ['Rain showers', 'rain', '☂'];
    if (code === 85 || code === 86) return ['Wintry showers', 'rain', '☂'];
    if (code >= 95) return ['Thunderstorm', 'rain', '⚡'];
    return ['Variable conditions', 'cloud', '☁'];
  };
  const dateLabel = (value, index) => {
    if (index === 0) return 'Today';
    const [year, month, day] = value.split('-').map(Number);
    return new Intl.DateTimeFormat('en-LK', { weekday: 'short', timeZone: timezone }).format(new Date(Date.UTC(year, month - 1, day, 12)));
  };
  const setText = (id, value) => { const node = $(id); if (node) node.textContent = value; };
  const renderDays = (daily) => {
    const list = $('weatherForecast');
    list.replaceChildren();
    daily.time.slice(0, 5).forEach((date, index) => {
      const [label, sky, icon] = descriptions(daily.weather_code[index]);
      const row = document.createElement('div');
      row.className = 'weather-day';
      row.dataset.sky = sky;
      const day = document.createElement('span'); day.className = 'weather-day-name'; day.textContent = dateLabel(date, index);
      const mark = document.createElement('span'); mark.className = 'weather-day-icon'; mark.textContent = icon; mark.setAttribute('aria-label', label);
      const temps = document.createElement('span'); temps.className = 'weather-day-temperatures'; temps.textContent = `${Math.round(daily.temperature_2m_min[index])}° / ${Math.round(daily.temperature_2m_max[index])}°`;
      const rain = document.createElement('span'); rain.className = 'weather-day-rain'; rain.textContent = `${Math.round(daily.precipitation_probability_max[index] ?? 0)}%`;
      row.append(day, mark, temps, rain);
      list.append(row);
    });
  };
  const loadWeather = async () => {
    const refresh = $('weatherRefresh');
    if (refresh) { refresh.disabled = true; refresh.textContent = 'Updating...'; }
    panel.dataset.state = 'loading';
    const params = new URLSearchParams({
      latitude: String(latitude), longitude: String(longitude), timezone,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum',
      forecast_days: '5', temperature_unit: 'celsius', wind_speed_unit: 'kmh', precipitation_unit: 'mm', cell_selection: 'land'
    });
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { headers: { Accept: 'application/json' }, cache: 'no-store' });
      if (!response.ok) throw new Error(`Weather service returned ${response.status}`);
      const data = await response.json();
      const current = data.current;
      const [condition, sky, icon] = descriptions(current.weather_code);
      panel.dataset.sky = sky;
      const hero = document.querySelector('.hero');
      if (hero) hero.dataset.sky = sky;
      panel.dataset.state = 'ready';
      $('weatherIcon').textContent = icon;
      $('weatherIcon').setAttribute('aria-label', condition);
      setText('weatherTemp', `${Math.round(current.temperature_2m)}°`);
      setText('weatherCondition', condition);
      setText('weatherFeels', `${Math.round(current.apparent_temperature)}°C`);
      setText('weatherWind', `${Math.round(current.wind_speed_10m)} km/h`);
      setText('weatherRainToday', `${Math.round(data.daily.precipitation_probability_max[0] ?? 0)}%`);
      const time = new Date(current.time);
      setText('weatherUpdated', `UPDATED ${new Intl.DateTimeFormat('en-LK', { hour: 'numeric', minute: '2-digit', timeZone: timezone }).format(time)}`);
      renderDays(data.daily);
    } catch (error) {
      panel.dataset.state = 'error';
      const hero = document.querySelector('.hero');
      if (hero) hero.removeAttribute('data-sky');
      setText('weatherCondition', 'Forecast unavailable');
      setText('weatherUpdated', 'TRY AGAIN');
      const list = $('weatherForecast');
      list.replaceChildren();
      const message = document.createElement('p'); message.className = 'weather-error'; message.textContent = 'Weather data could not be loaded. Check your connection and refresh.'; list.append(message);
    } finally {
      if (refresh) { refresh.disabled = false; refresh.textContent = 'Refresh'; }
    }
  };

  if (window.matchMedia('(max-width: 760px)').matches) panel.removeAttribute('open');
  $('weatherRefresh')?.addEventListener('click', (event) => { event.preventDefault(); loadWeather(); });
  loadWeather();
})();
