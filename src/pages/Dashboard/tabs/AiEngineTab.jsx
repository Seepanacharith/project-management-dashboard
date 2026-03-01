import React from 'react';
import { RISK_COLORS, RISK_BG, WEATHER_ICONS } from "../../../data/initialProject";

export const AiEngineTab = ({ project, history, tick, aiOptMsg, handleOptimize }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
        <div className="card" style={{ padding: "2rem" }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", marginBottom: "0.5rem" }}>Optimisation Engine</div>
          <p style={{ color: "var(--slate)", fontSize: "0.875rem", lineHeight: 1.75, marginBottom: "1.75rem" }}>
            The DSIS AI engine continuously analyses deviations in schedule, resource allocation, and site conditions. Trigger a manual re-optimisation cycle to reduce risk and tighten the critical path.
          </p>
          <button className="btn-primary" onClick={handleOptimize} style={{ marginBottom: "1.125rem" }}>⚡ Run AI Optimisation</button>
          {aiOptMsg && (
            <div style={{ padding: "0.875rem 1rem", background: "var(--green-lt)", border: "1px solid #bbf7d0", borderRadius: "var(--radius-sm)", fontSize: "0.85rem", color: "var(--green)", fontWeight: 500 }}>
              ✅ {aiOptMsg}
            </div>
          )}
        </div>

        <div className="card" style={{ padding: "2rem" }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", marginBottom: "1.25rem" }}>Current Insight</div>
          <div style={{ padding: "1rem 1.25rem", background: "var(--bg)", border: "1px solid var(--border)", borderLeft: "4px solid var(--blue)", borderRadius: "var(--radius-sm)", fontSize: "0.875rem", color: "var(--text2)", lineHeight: 1.75, marginBottom: "1.125rem" }}>
            {project.aiMessage}
          </div>
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            <span className="pill" style={{ background: RISK_BG[project.riskLevel], color: RISK_COLORS[project.riskLevel] }}>Risk: {project.riskLevel}</span>
            <span className="pill" style={{ background: "var(--bg)", color: "var(--slate)" }}>{WEATHER_ICONS[project.weather]} {project.weather}</span>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: "1.5rem" }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", marginBottom: "1.25rem" }}>System Metrics</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: "1rem" }}>
          {[
            { label: "Update Interval", value: "3 s" },
            { label: "Data Points", value: history.length },
            { label: "Simulation Tick", value: `#${tick}` },
            { label: "AI Model", value: "DSIS-v2" },
            { label: "Prediction Acc.", value: "94.2%" },
            { label: "ESG Score", value: `${project.sustainabilityScore}/100` },
          ].map(m => (
            <div key={m.label} style={{ padding: "0.875rem 1rem", background: "var(--bg)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)" }}>
              <div className="section-label" style={{ marginBottom: "0.35rem" }}>{m.label}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "1.05rem", color: "var(--navy)", fontWeight: 500 }}>{m.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
