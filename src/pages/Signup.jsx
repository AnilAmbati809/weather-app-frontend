// src/pages/Signup.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

    const onSubmit = async (e) => {
        e.preventDefault();
        setErr("");
        if (!email || !pwd || !confirmPwd) {
            setErr("Please fill all fields.");
            return;
        }
        if (pwd !== confirmPwd) {
            setErr("Passwords do not match.");
            return;
        }
        setLoading(true);
        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password: pwd }),
            });
            if (!res.ok) {
                const data = await res.json();
                setErr(data.error || "Signup failed");
                setLoading(false);
                return;
            }
            const data = await res.json();
            localStorage.setItem("token", data.token);
            setLoading(false);
            nav("/user");
        } catch (error) {
            setErr("Network error");
            setLoading(false);
        }
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-white relative overflow-hidden">
      {/* Live wallpaper: animated clouds and rain */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Clouds */}
        <div className="absolute top-10 left-0 w-32 h-20 bg-white/20 rounded-full animate-clouds opacity-70"></div>
        <div className="absolute top-20 right-0 w-40 h-24 bg-white/15 rounded-full animate-clouds opacity-60" style={{animationDelay: '5s'}}></div>
        <div className="absolute bottom-20 left-10 w-28 h-18 bg-white/25 rounded-full animate-clouds opacity-50" style={{animationDelay: '10s'}}></div>
        <div className="absolute top-1/2 right-10 w-36 h-22 bg-white/18 rounded-full animate-clouds opacity-65" style={{animationDelay: '15s'}}></div>
        {/* Rain drops */}
        <div className="absolute top-0 left-10 w-0.5 h-8 bg-blue-300 animate-rain opacity-60" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-0 left-20 w-0.5 h-12 bg-blue-400 animate-rain opacity-50" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-0 right-10 w-0.5 h-10 bg-blue-200 animate-rain opacity-70" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-0 right-20 w-0.5 h-6 bg-blue-300 animate-rain opacity-55" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute top-0 left-1/2 w-0.5 h-14 bg-blue-400 animate-rain opacity-45" style={{animationDelay: '2s'}}></div>
      </div>
      {/* Top brand bar */}
      <header className="border-b border-white/20 bg-white/10 backdrop-blur-md supports-[backdrop-filter]:bg-white/5">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            {/* Brand icon */}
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
            <a className="hover:text-white transition-colors font-semibold" href="/">Home</a>
            <a className="hover:text-white transition-colors font-semibold" href="/user">Dashboard</a>
            <a className="hover:text-white transition-colors font-semibold" href="/admin">Admin</a>
          </nav>
        </div>
      </header>

      {/* Auth layout */}
      <main className="mx-auto grid min-h-[calc(100vh-64px)] max-w-6xl grid-cols-1 items-stretch px-6 py-10 sm:grid-cols-2 sm:gap-10">
        {/* Left: atmospheric hero */}
        <section className="relative hidden rounded-2xl bg-gradient-to-br from-sky-600 via-sky-500 to-indigo-500 p-8 text-white shadow-2xl sm:block overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.25),transparent_55%)]"></div>
          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold leading-tight">
              Join KLU Weather
            </h1>
            <p className="mt-3 max-w-sm text-white/90">
              Create your account to access personalized weather dashboards and real-time forecasts.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white/15 p-4 backdrop-blur">
                <p className="text-sm font-semibold">Free Account</p>
                <p className="text-white/85 text-sm">No fees, unlimited access</p>
              </div>
              <div className="rounded-xl bg-white/15 p-4 backdrop-blur">
                <p className="text-sm font-semibold">Secure</p>
                <p className="text-white/85 text-sm">Your data is protected</p>
              </div>
              <div className="rounded-xl bg-white/15 p-4 backdrop-blur">
                <p className="text-sm font-semibold">Easy Setup</p>
                <p className="text-white/85 text-sm">Get started in minutes</p>
              </div>
              <div className="rounded-xl bg-white/15 p-4 backdrop-blur">
                <p className="text-sm font-semibold">Mobile Ready</p>
                <p className="text-white/85 text-sm">Access anywhere</p>
              </div>
            </div>
          </div>
          {/* Soft glow accents */}
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/20 blur-2xl"></div>
          <div className="pointer-events-none absolute -top-8 -left-8 h-28 w-28 rounded-full bg-white/15 blur-xl"></div>
        </section>

        {/* Right: sign-up card */}
        <section className="flex items-center">
          <div className="w-full">
            <div className="mx-auto w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 backdrop-blur-lg p-6 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-yellow-400 shadow-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-blue-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold leading-none text-white">
                    Sign up for KLU Weather
                  </h2>
                  <p className="mt-1 text-sm text-cyan-100">
                    Create your account to get started
                  </p>
                </div>
              </div>

              <form className="mt-6 space-y-4" onSubmit={onSubmit}>
                <div>
                  <label className="text-sm font-semibold text-white">
                    Email
                  </label>
                  <input
                    type="email"
                    className="mt-1 w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2 text-white placeholder-cyan-200 outline-none ring-0 transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                    placeholder="name@klu.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-white">
                    Password
                  </label>
                  <div className="mt-1 flex items-center rounded-lg border border-white/30 bg-white/20 pr-2 focus-within:border-yellow-400 focus-within:ring-2 focus-within:ring-yellow-300">
                    <input
                      type={showPwd ? "text" : "password"}
                      className="w-full rounded-lg bg-transparent px-3 py-2 text-white placeholder-cyan-200 outline-none"
                      placeholder="••••••••"
                      value={pwd}
                      onChange={(e) => setPwd(e.target.value)}
                    />
                    <button
                      type="button"
                      className="text-sm text-cyan-200 hover:text-white transition-colors"
                      onClick={() => setShowPwd((v) => !v)}
                    >
                      {showPwd ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-white">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    className="mt-1 w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2 text-white placeholder-cyan-200 outline-none ring-0 transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                    placeholder="••••••••"
                    value={confirmPwd}
                    onChange={(e) => setConfirmPwd(e.target.value)}
                  />
                </div>

                {err && <p className="text-sm text-red-300 font-medium">{err}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-yellow-400 px-4 py-3 font-bold text-blue-800 shadow-lg hover:bg-yellow-300 active:bg-yellow-500 disabled:opacity-60 transition-colors"
                >
                  {loading ? "Signing up..." : "Sign up"}
                </button>

                <button
                  type="button"
                  onClick={() => nav("/")}
                  className="w-full rounded-lg border border-white/30 bg-white/10 px-4 py-2 font-medium text-white hover:bg-white/20 transition-colors"
                >
                  Already have an account? Sign in
                </button>

                <p className="pt-1 text-center text-sm text-cyan-200">
                  By signing up, you agree to our Terms and Privacy Policy.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
