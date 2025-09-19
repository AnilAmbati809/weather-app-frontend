// src/pages/AdminDashboard.jsx
import React, { useState } from "react";

export default function AdminDashboard() {
  const [city, setCity] = useState("New York");
  const [data, setData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [apiKeyStatus, setApiKeyStatus] = useState("Checking...");
  const [promoteEmail, setPromoteEmail] = useState("");
  const [promoteMessage, setPromoteMessage] = useState("");
  const [demoteEmail, setDemoteEmail] = useState("");
  const [demoteMessage, setDemoteMessage] = useState("");
  const [cityUsageStats, setCityUsageStats] = useState(null);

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

  const checkApiKeyStatus = async () => {
    try {
      const apiKey = process.env.REACT_APP_WEATHER_KEY || "6974ef968fe2221f575e6a2ef4204889";
      const url = `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${apiKey}&units=metric`;
      const res = await fetch(url);
      if (res.ok) {
        setApiKeyStatus("Valid");
      } else {
        setApiKeyStatus("Invalid");
      }
    } catch (e) {
      setApiKeyStatus("Invalid");
    }
  };

  const handlePromote = async () => {
    if (!promoteEmail.trim()) return;
    setPromoteMessage("");
    const token = localStorage.getItem("token");
    if (!token) {
      setPromoteMessage("No authentication token found");
      return;
    }
    try {
      const backendBaseUrl = process.env.REACT_APP_BACKEND_URL || "";
      const res = await fetch(`${backendBaseUrl}/api/admin/promote`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: promoteEmail })
      });
      if (res.ok) {
        setPromoteMessage("User promoted to admin successfully");
        setPromoteEmail("");
      } else {
        let message = "Failed to promote user";
        const text = await res.text();
        try {
          const data = JSON.parse(text);
          message = data.message || message;
        } catch (e) {
          message = text || message;
        }
        setPromoteMessage(message);
      }
    } catch (e) {
      console.error("Promotion error:", e);
      setPromoteMessage("Network error: " + e.message);
    }
  };

  const handleDemote = async () => {
    if (!demoteEmail.trim()) return;
    setDemoteMessage("");
    const token = localStorage.getItem("token");
    if (!token) {
      setDemoteMessage("No authentication token found");
      return;
    }
    try {
      const backendBaseUrl = process.env.REACT_APP_BACKEND_URL || "";
      const res = await fetch(`${backendBaseUrl}/api/admin/demote`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: demoteEmail })
      });
      if (res.ok) {
        setDemoteMessage("User demoted from admin successfully");
        setDemoteEmail("");
      } else {
        let message = "Failed to demote user";
        const text = await res.text();
        try {
          const data = JSON.parse(text);
          message = data.message || message;
        } catch (e) {
          message = text || message;
        }
        setDemoteMessage(message);
      }
    } catch (e) {
      console.error("Demotion error:", e);
      setDemoteMessage("Network error: " + e.message);
    }
  };

  const fetchCityUsageStats = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const backendBaseUrl = process.env.REACT_APP_BACKEND_URL || "";
      const res = await fetch(`${backendBaseUrl}/api/admin/city-usage`, {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setCityUsageStats(data);
      } else {
        console.error("Failed to fetch city usage stats");
      }
    } catch (e) {
      console.error("Error fetching city usage stats:", e);
    }
  };

  // Check API key and fetch city usage stats on component mount
  React.useEffect(() => {
    checkApiKeyStatus();
    fetchCityUsageStats();
  }, []);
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
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-black text-white drop-shadow-lg">Admin Dashboard</h1>

        {/* Weather Search Section */}
        <div className="mt-6 rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-2xl border border-white/20">
          <h2 className="text-xl font-semibold text-white mb-4">Weather Management</h2>
          <div className="flex gap-3">
            <input
              className="flex-1 h-11 rounded-lg border-none px-3 text-slate-900 outline-none focus:ring-2 focus:ring-white/60"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Search city (e.g., New York)"
            />
            <button
              className="h-11 rounded-lg bg-white px-4 font-medium text-sky-700 hover:bg-slate-100 active:bg-slate-200 disabled:opacity-60"
              onClick={handleGetWeather}
              disabled={loading}
            >
              {loading ? "Loading..." : "Get Weather"}
            </button>
          </div>
          {err && <p className="mt-3 text-red-300 font-medium">{err}</p>}
        </div>

        {/* User Management Section */}
        <div className="mt-6 rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-2xl border border-white/20">
          <h2 className="text-xl font-semibold text-white mb-4">User Management</h2>
          <div className="flex gap-3 mb-4">
            <input
              className="flex-1 h-11 rounded-lg border-none px-3 text-slate-900 outline-none focus:ring-2 focus:ring-white/60"
              value={promoteEmail}
              onChange={(e) => setPromoteEmail(e.target.value)}
              placeholder="Enter user email to promote to admin"
            />
            <button
              className="h-11 rounded-lg bg-white px-4 font-medium text-sky-700 hover:bg-slate-100 active:bg-slate-200"
              onClick={handlePromote}
            >
              Promote to Admin
            </button>
          </div>
          {promoteMessage && <p className="mt-3 text-yellow-300 font-medium">{promoteMessage}</p>}
          <div className="flex gap-3 mt-4">
            <input
              className="flex-1 h-11 rounded-lg border-none px-3 text-slate-900 outline-none focus:ring-2 focus:ring-white/60"
              value={demoteEmail}
              onChange={(e) => setDemoteEmail(e.target.value)}
              placeholder="Enter user email to demote from admin"
            />
            <button
              className="h-11 rounded-lg bg-white px-4 font-medium text-sky-700 hover:bg-slate-100 active:bg-slate-200"
              onClick={handleDemote}
            >
              Demote from Admin
            </button>
          </div>
          {demoteMessage && <p className="mt-3 text-red-300 font-medium">{demoteMessage}</p>}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-2xl border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-2">City Usage Stats</h2>
            {cityUsageStats ? (
              <ul className="text-cyan-100 max-h-48 overflow-y-auto">
                {Object.entries(cityUsageStats).map(([city, count]) => (
                  <li key={city} className="mb-1">
                    <span className="font-semibold">{city}</span>: {count}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-cyan-100">Loading city usage statistics...</p>
            )}
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-2xl border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-2">API Key Status</h2>
            <p className="text-cyan-100">{apiKeyStatus}</p>
          </div>
        </div>

        {/* Weather Display */}
        {data && (
          <div className="mt-6 rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-2xl border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4">Current Weather for {data.name}, {data.sys.country}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-white/10 backdrop-blur p-4 border border-white/20">
                <p className="text-sm text-cyan-100">Temperature</p>
                <p className="mt-2 text-2xl font-bold text-white">{Math.round(data.main.temp)}°C</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur p-4 border border-white/20">
                <p className="text-sm text-cyan-100">Condition</p>
                <p className="mt-2 text-lg font-semibold text-white capitalize">{data.weather[0].description}</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur p-4 border border-white/20">
                <p className="text-sm text-cyan-100">Humidity</p>
                <p className="mt-2 text-2xl font-semibold text-white">{data.main.humidity}%</p>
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
          </div>
        )}
      </div>
      {/* Footer */}
      <footer className="border-t border-white/20 bg-white/10 backdrop-blur-md mt-12">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm text-cyan-100">
          <span>© {new Date().getFullYear()} KLU Weather</span>
          <span>Built with React + Tailwind</span>
        </div>
      </footer>
    </div>
  );
}
