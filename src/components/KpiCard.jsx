import React from 'react';

export const KpiCard = ({ label, value, sub, icon, color = "var(--blue)", bg = "var(--blue-lt)" }) => {
  return (
    <div className="card" style={{ padding: "1.25rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="section-label">{label}</span>
        <span style={{ fontSize: "1.05rem", background: bg, borderRadius: "8px", width: "34px", height: "34px", display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</span>
      </div>
      <div style={{ fontFamily: "var(--serif)", fontSize: "1.7rem", color, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: "0.77rem", color: "var(--slate)", marginTop: "-0.2rem" }}>{sub}</div>}
    </div>
  );
};
