import React from 'react';

export const Sidebar = ({ project, activeNav, setActiveNav, alerts, tick, onNewProject, onLogout }) => {
  const navItems = [
    { id: "overview", label: "Overview", icon: "⊞" },
    { id: "analytics", label: "Analytics", icon: "↗" },
    { id: "ai", label: "AI Engine", icon: "◈" },
    { id: "events", label: "Events & Alerts", icon: "⚑" },
  ];

  return (
    <aside style={{ width: "232px", flexShrink: 0, background: "var(--surface)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", padding: "1.5rem 1rem", position: "sticky", top: 0, height: "100vh", overflowY: "auto" }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", padding: "0 0.5rem", marginBottom: "1.75rem" }}>
        <div style={{ width: "30px", height: "30px", background: "var(--blue)", borderRadius: "7px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ color: "#fff", fontFamily: "var(--serif)", fontSize: "0.95rem" }}>D</span>
        </div>
        <div>
          <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", lineHeight: 1 }}>DSIS</div>
          <div style={{ fontSize: "0.58rem", color: "var(--slate)", fontFamily: "var(--mono)", letterSpacing: "0.06em", marginTop: "2px" }}>Intelligence Platform</div>
        </div>
      </div>

      {/* Live status */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 0.875rem", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "var(--radius-sm)", marginBottom: "1.5rem" }}>
        <span className="live-dot" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--green)", flexShrink: 0 }} />
        <span style={{ fontSize: "0.73rem", fontWeight: 600, color: "var(--green)" }}>Live Monitoring</span>
        <span style={{ marginLeft: "auto", fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--slate-lt)" }}>#{tick}</span>
      </div>

      {/* Nav */}
      <div style={{ fontSize: "0.62rem", fontWeight: 600, color: "var(--slate-lt)", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0 0.5rem", marginBottom: "0.4rem" }}>Navigation</div>
      <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        {navItems.map(n => (
          <button key={n.id} className={`nav-link${activeNav === n.id ? " active" : ""}`} onClick={() => setActiveNav(n.id)}>
            <span style={{ fontSize: "0.95rem", opacity: 0.8 }}>{n.icon}</span>
            <span>{n.label}</span>
            {n.id === "events" && alerts.length > 0 && (
              <span style={{ marginLeft: "auto", background: "var(--red)", color: "#fff", borderRadius: "99px", fontSize: "0.62rem", fontWeight: 700, padding: "1px 6px" }}>{alerts.length}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="divider" style={{ marginTop: "1.25rem" }} />

      {/* Active project */}
      <div style={{ padding: "0.875rem", background: "var(--bg)", borderRadius: "var(--radius-sm)", margin: "0.5rem 0" }}>
        <div style={{ fontSize: "0.6rem", fontFamily: "var(--mono)", color: "var(--slate)", marginBottom: "0.35rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>Active Project</div>
        <div style={{ fontSize: "0.85rem", fontWeight: 600, lineHeight: 1.35 }}>{project.name}</div>
        <div style={{ fontSize: "0.73rem", color: "var(--slate)", marginTop: "0.15rem" }}>{project.location}</div>
      </div>

      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
        <button className="btn-ghost" style={{ width: "100%", justifyContent: "flex-start" }} onClick={onNewProject}>+ New Project</button>
        <button className="btn-ghost" style={{ width: "100%", justifyContent: "flex-start", color: "#ef4444", borderColor: "transparent" }} onClick={onLogout}>Sign Out</button>
      </div>
    </aside>
  );
};
