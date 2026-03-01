import React, { useState } from 'react';

const LoginPage = ({ onLogin }) => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) => {
    e.preventDefault();
    if (!user || !pass) { setErr("Please fill in all fields to continue."); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 800);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", overflow: "hidden" }}>
      {/* Left — brand panel */}
      <div style={{ flex: "0 0 52%", background: "linear-gradient(145deg, #0f172a 0%, #1e3a8a 100%)", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "3rem 3.5rem", position: "relative", overflow: "hidden" }}>
        {/* Decorative rings */}
        {[400, 260].map((s, i) => (
          <div key={i} style={{ position: "absolute", top: `${i * -60 - 100}px`, right: `${i * -60 - 100}px`, width: `${s}px`, height: `${s}px`, borderRadius: "50%", border: `1px solid rgba(255,255,255,${0.05 + i * 0.03})`, pointerEvents: "none" }} />
        ))}
        <div style={{ position: "absolute", bottom: "-100px", left: "8%", width: "280px", height: "280px", borderRadius: "50%", background: "rgba(37,99,235,0.09)", pointerEvents: "none" }} />

        {/* Logo */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.6rem" }}>
            <div style={{ width: "38px", height: "38px", background: "var(--blue)", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontFamily: "var(--serif)", fontSize: "1.1rem" }}>D</span>
            </div>
            <span style={{ fontFamily: "var(--serif)", fontSize: "1.55rem", color: "#fff", letterSpacing: "-0.01em" }}>DSIS</span>
          </div>
          <p style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "rgba(255,255,255,0.32)", letterSpacing: "0.18em" }}>DYNAMIC SITE INTELLIGENCE SYSTEM</p>
        </div>

        {/* Hero */}
        <div style={{ zIndex: 1 }}>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem, 3.5vw, 3rem)", color: "#fff", lineHeight: 1.22, marginBottom: "1.25rem", maxWidth: "460px" }}>
            AI-Powered Construction Intelligence Platform
          </h1>
          <p style={{ color: "rgba(255,255,255,0.52)", fontSize: "0.95rem", maxWidth: "400px", lineHeight: 1.8 }}>
            Monitor site progress, anticipate risks, and optimise resources in real time — all from a single unified dashboard.
          </p>
          <div style={{ display: "flex", gap: "0.6rem", marginTop: "2rem", flexWrap: "wrap" }}>
            {["Live Simulation", "AI Insights", "Risk Monitoring", "Budget Analytics"].map(f => (
              <span key={f} style={{ padding: "0.32rem 0.875rem", border: "1px solid rgba(255,255,255,0.16)", borderRadius: "99px", color: "rgba(255,255,255,0.68)", fontSize: "0.77rem" }}>{f}</span>
            ))}
          </div>
        </div>

        <p style={{ fontFamily: "var(--mono)", fontSize: "0.62rem", color: "rgba(255,255,255,0.18)" }}>© 2025 DSIS Platform · All rights reserved</p>
      </div>

      {/* Right — sign-in form */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)", padding: "2rem" }}>
        <div className="page-enter" style={{ width: "100%", maxWidth: "400px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.1rem", marginBottom: "0.4rem" }}>Sign in</h2>
          <p style={{ color: "var(--slate)", fontSize: "0.875rem", marginBottom: "2.25rem" }}>Enter your credentials to access the platform.</p>

          <form onSubmit={handle} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text2)", marginBottom: "0.42rem" }}>Email address</label>
              <input className="field" value={user} onChange={e => setUser(e.target.value)} placeholder="you@company.com" />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text2)", marginBottom: "0.42rem" }}>Password</label>
              <input className="field" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••••" />
            </div>
            {err && <div style={{ padding: "0.7rem 1rem", background: "var(--red-lt)", border: "1px solid #fecaca", borderRadius: "var(--radius-sm)", fontSize: "0.82rem", color: "var(--red)" }}>{err}</div>}
            <button type="submit" className="btn-primary" style={{ width: "100%", padding: "0.75rem", fontSize: "0.925rem" }}>
              {loading ? "Signing in…" : "Sign in to Dashboard →"}
            </button>
          </form>

          <div style={{ marginTop: "1.5rem", padding: "0.875rem 1rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", fontSize: "0.8rem", color: "var(--slate)" }}>
            <strong style={{ color: "var(--text2)" }}>Demo:</strong> Any email and password will work.
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
