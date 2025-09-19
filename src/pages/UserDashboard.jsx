// src/pages/UserDashboard.jsx
import React, { useState } from "react";

export default function UserDashboard() {
  const [city, setCity] = useState("New York");
  const [data, setData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

    const handleGetWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setErr("");
    try {
      const apiKey = process.env.REACT_APP_WEATHER_KEY || "6974ef968fe2221f575e6a2ef4204889";
      const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${apiKey}&units=metric`;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
        city
      )}&appid=${apiKey}&units=metric`;

      const [currentRes, forecastRes] = await Promise.all([
        fetch(currentUrl),
        fetch(forecastUrl)
      ]);

      if (!currentRes.ok) {
        const txt = await currentRes.text();
        throw new Error(`Current weather request failed (${currentRes.status}): ${txt}`);
      }
      if (!forecastRes.ok) {
        const txt = await forecastRes.text();
        throw new Error(`Forecast request failed (${forecastRes.status}): ${txt}`);
      }

      const currentJson = await currentRes.json();
      const forecastJson = await forecastRes.json();

      setData(currentJson);
      setForecast(forecastJson);
    } catch (e) {
      console.error(e);
      setData(null);
      setForecast(null);
      setErr("Could not fetch weather. Check city name or API key.");
    } finally {
      setLoading(false);
    }
  };

  const temp = Math.round(data?.main?.temp ?? 0);
  const humidity = data?.main?.humidity ?? "-";
  const desc = data?.weather?.description ?? "-";
  const place = data ? `${data?.name}, ${data?.sys?.country}` : "Search a city";

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-white relative overflow-hidden">
      {/* Live wallpaper: animated clouds and rain */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Clouds */}
        <div className="absolute top-10 left-0 w-32 h-20 bg-white/30 rounded-full animate-clouds opacity-80"></div>
        <div className="absolute top-20 right-0 w-40 h-24 bg-white/25 rounded-full animate-clouds opacity-70" style={{animationDelay: '5s'}}></div>
        <div className="absolute bottom-20 left-10 w-28 h-18 bg-white/35 rounded-full animate-clouds opacity-60" style={{animationDelay: '10s'}}></div>
        <div className="absolute top-1/2 right-10 w-36 h-22 bg-white/28 rounded-full animate-clouds opacity-75" style={{animationDelay: '15s'}}></div>
        {/* Rain drops */}
        <div className="absolute top-0 left-10 w-0.5 h-8 bg-blue-200 animate-rain opacity-80" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-0 left-20 w-0.5 h-12 bg-cyan-200 animate-rain opacity-70" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-0 right-10 w-0.5 h-10 bg-blue-100 animate-rain opacity-90" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-0 right-20 w-0.5 h-6 bg-cyan-300 animate-rain opacity-75" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute top-0 left-1/2 w-0.5 h-14 bg-blue-300 animate-rain opacity-65" style={{animationDelay: '2s'}}></div>
      </div>
      {/* Sticky branded header */}
      <header className="sticky top-0 z-30 border-b border-white/20 bg-white/10 backdrop-blur-md supports-[backdrop-filter]:bg-white/5">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="relative h-12 w-12">
              <div className="absolute inset-0 rounded-2xl bg-yellow-400 shadow-lg"></div>
              <div className="absolute -inset-2 rounded-2xl bg-yellow-300/50 blur-lg"></div>
              <svg className="relative h-12 w-12 text-blue-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-2xl font-black tracking-tight text-white drop-shadow-lg">
                KLU Weather
              </div>
              <div className="text-sm font-semibold text-cyan-100 -mt-1 drop-shadow">
                Professional Forecasts & Insights
              </div>
            </div>
          </div>
          <nav className="hidden gap-6 text-cyan-100 sm:flex">
            <a className="hover:text-white transition-colors font-semibold" href="/" onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }}>Logout</a>
          </nav>
        </div>
      </header>

      {/* Hero/search section */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pt-10">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-500 p-6 text-white shadow-xl">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Today at a glance
                </h1>
                <p className="mt-2 text-white/90">
                  Get live temperature, conditions, and humidity for any city.
                </p>
                <div className="mt-4 flex gap-3">
                  <input
                    className="flex-1 h-11 rounded-lg border-none px-3 text-slate-900 outline-none focus:ring-2 focus:ring-white/60"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Search city (e.g., Guntur)"
                  />
                  <button
                    className="h-11 rounded-lg bg-white px-4 font-medium text-sky-700 hover:bg-slate-100 active:bg-slate-200 disabled:opacity-60"
                    onClick={handleGetWeather}
                    disabled={loading}
                  >
                    {loading ? "Loading..." : "Get Weather"}
                  </button>
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/15 p-4 text-center backdrop-blur">
                  <p className="text-xs text-white/80">Location</p>
                  <p className="mt-1 text-lg font-semibold">{place}</p>
                </div>
                <div className="rounded-xl bg-white/15 p-4 text-center backdrop-blur">
                  <p className="text-xs text-white/80">Temp</p>
                  <p className="mt-1 text-2xl font-bold">{temp}°C</p>
                </div>
                <div className="rounded-xl bg-white/15 p-4 text-center backdrop-blur">
                  <p className="text-xs text-white/80">Humidity</p>
                  <p className="mt-1 text-2xl font-bold">{humidity}%</p>
                </div>
              </div>
            </div>
          </div>

          {err && <p className="mt-3 text-red-300 font-medium">{err}</p>}
        </div>
      </section>

      {/* Content grid */}
      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main weather card */}
          <section className="lg:col-span-2 rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-2xl border border-white/20">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Current conditions
                </h2>
                <p className="mt-1 text-cyan-100">{place}</p>
              </div>
              <span className="rounded-lg bg-yellow-400/20 px-3 py-1 text-sm font-medium text-yellow-100 border border-yellow-300/30">
                KLU Weather
              </span>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div className="rounded-xl bg-white/10 backdrop-blur p-5 border border-white/20">
                <p className="text-sm text-cyan-100">Temperature</p>
                <p className="mt-2 text-4xl font-bold text-white">{temp}°C</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur p-5 border border-white/20">
                <p className="text-sm text-cyan-100">Condition</p>
                <p className="mt-2 text-xl font-semibold text-white capitalize">{desc}</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur p-5 border border-white/20">
                <p className="text-sm text-cyan-100">Humidity</p>
                <p className="mt-2 text-2xl font-semibold text-white">{humidity}%</p>
              </div>
            </div>

            {/* Hourly Preview */}
            {forecast && forecast.list && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-white mb-4">Hourly Preview</h3>
                <div className="grid gap-4 sm:grid-cols-6">
                  {forecast.list.slice(0, 6).map((item, index) => {
                    const time = new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    return (
                      <div key={index} className="rounded-xl bg-white/10 backdrop-blur p-3 border border-white/20 text-center">
                        <p className="text-sm text-cyan-100">{time}</p>
                        <p className="mt-1 text-lg font-bold text-white">{Math.round(item.main.temp)}°C</p>
                        <p className="text-xs text-cyan-200 capitalize">{item.weather[0].description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 7-Day Outlook */}
            {forecast && forecast.list && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-white mb-4">7-Day Outlook</h3>
                <div className="grid gap-4 sm:grid-cols-5">
                  {(() => {
                    const daily = {};
                    forecast.list.forEach(item => {
                      const date = new Date(item.dt * 1000).toDateString();
                      if (!daily[date]) {
                        daily[date] = { temps: [], conditions: [] };
                      }
                      daily[date].temps.push(item.main.temp);
                      daily[date].conditions.push(item.weather[0].description);
                    });
                    return Object.entries(daily).slice(0, 5).map(([date, data], index) => {
                      const minTemp = Math.min(...data.temps);
                      const maxTemp = Math.max(...data.temps);
                      const condition = data.conditions[0]; // Take first condition
                      return (
                        <div key={index} className="rounded-xl bg-white/10 backdrop-blur p-4 border border-white/20 text-center">
                          <p className="text-sm text-cyan-100">{new Date(date).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                          <p className="mt-2 text-lg font-bold text-white">{Math.round(maxTemp)}° / {Math.round(minTemp)}°C</p>
                          <p className="text-xs text-cyan-200 capitalize">{condition}</p>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            )}
          </section>

          {/* Side panel */}
          <aside className="rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-2xl border border-white/20">
            <h3 className="text-lg font-semibold text-white">Highlights</h3>
            <ul className="mt-4 space-y-3 text-cyan-100">
              <li className="rounded-lg border border-white/30 bg-white/5 backdrop-blur p-3">
                KLU Weather • Fast and accurate
              </li>
              <li className="rounded-lg border border-white/30 bg-white/5 backdrop-blur p-3">
                Clean UI • Powered by Tailwind
              </li>
              <li className="rounded-lg border border-white/30 bg-white/5 backdrop-blur p-3">
                Admin tools • Usage insights
              </li>
            </ul>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/20 bg-white/10 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm text-cyan-100">
          <span>© {new Date().getFullYear()} KLU Weather</span>
          <span>Built with React + Tailwind</span>
        </div>
      </footer>
    </div>
  );
}
