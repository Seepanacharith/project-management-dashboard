import React from 'react';
import { WEATHER_ICONS, RISK_COLORS, RISK_BG } from "../../data/initialProject";

export const TopBar = ({ project, activeNav, budgetPct }) => {
  const titles = { overview: "Project Overview", analytics: "Analytics", ai: "AI Engine", events: "Events & Alerts" };

  return (
    <header style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "0 2rem", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
      <div>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: "1.2rem", lineHeight: 1 }}>
          {titles[activeNav]}
        </h2>
        <p style={{ fontSize: "0.73rem", color: "var(--slate)", marginTop: "2px" }}>{project.buildingType} · {project.location}</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", padding: "0.32rem 0.75rem", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "99px", fontSize: "0.77rem", color: "var(--text2)" }}>
          {WEATHER_ICONS[project.weather]} {project.weather}
        </div>
        <span className="pill" style={{ background: RISK_BG[project.riskLevel], color: RISK_COLORS[project.riskLevel] }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: RISK_COLORS[project.riskLevel] }} />
          {project.riskLevel} Risk
        </span>
        <span className="pill" style={{ background: "var(--green-lt)", color: "var(--green)" }}>🌱 ESG {project.sustainabilityScore}</span>
      </div>
    </header>
  );
};
