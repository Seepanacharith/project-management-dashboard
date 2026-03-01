import React from 'react';
import { EVENT_COLORS, EVENT_ICONS } from "../data/initialProject";

export const AlertToast = ({ alert }) => {
  return (
    <div className="alert-enter card" style={{ padding: "1rem 1.125rem", borderLeft: `4px solid ${EVENT_COLORS[alert.type]}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
        <span style={{ fontSize: "0.875rem" }}>{EVENT_ICONS[alert.type]}</span>
        <span style={{ fontSize: "0.77rem", fontWeight: 700, color: EVENT_COLORS[alert.type] }}>{alert.type}</span>
        <span style={{ marginLeft: "auto", fontSize: "0.62rem", color: "var(--slate)", fontFamily: "var(--mono)" }}>LIVE</span>
      </div>
      <p style={{ fontSize: "0.78rem", color: "var(--text2)", lineHeight: 1.55 }}>{alert.msg}</p>
    </div>
  );
};
