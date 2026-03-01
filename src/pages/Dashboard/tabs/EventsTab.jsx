import React from 'react';
import { EVENT_COLORS, EVENT_ICONS, EVENTS } from "../../../data/initialProject";

export const EventsTab = ({ alerts }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div className="card" style={{ padding: "1.5rem" }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: "1.15rem", marginBottom: "1.25rem" }}>Active Alerts</div>
        {alerts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--slate)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>✅</div>
            <div style={{ fontWeight: 600, marginBottom: "0.3rem" }}>All clear</div>
            <div style={{ fontSize: "0.875rem" }}>No active alerts. All systems are operating normally.</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {alerts.map(a => (
              <div key={a.id} className="alert-enter" style={{ display: "flex", gap: "1rem", padding: "1rem 1.25rem", background: "var(--bg)", border: `1px solid ${EVENT_COLORS[a.type]}44`, borderLeft: `4px solid ${EVENT_COLORS[a.type]}`, borderRadius: "var(--radius-sm)" }}>
                <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>{EVENT_ICONS[a.type]}</span>
                <div>
                  <div style={{ fontWeight: 700, color: EVENT_COLORS[a.type], marginBottom: "0.22rem", fontSize: "0.875rem" }}>{a.type}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text2)", lineHeight: 1.6 }}>{a.msg}</div>
                </div>
                <div style={{ marginLeft: "auto", fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--slate-lt)", flexShrink: 0 }}>LIVE</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card" style={{ padding: "1.5rem" }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", marginBottom: "1.25rem" }}>Event Reference Guide</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
          {EVENTS.map(ev => (
            <div key={ev} style={{ padding: "1rem 1.125rem", border: `1px solid ${EVENT_COLORS[ev]}2a`, borderTop: `3px solid ${EVENT_COLORS[ev]}`, borderRadius: "var(--radius-sm)", background: "var(--bg)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <span style={{ fontSize: "1.05rem" }}>{EVENT_ICONS[ev]}</span>
                <span style={{ fontWeight: 700, fontSize: "0.875rem", color: EVENT_COLORS[ev] }}>{ev}</span>
              </div>
              <p style={{ fontSize: "0.78rem", color: "var(--slate)", lineHeight: 1.65 }}>
                {{ "Rain Delay": "Triggered by adverse weather. Suspends outdoor site activities and activates schedule buffer.", "Material Shortage": "Supply chain disruption detected. AI initiates alternative sourcing protocols.", "Equipment Failure": "Critical equipment fault detected. Backup systems and maintenance crew dispatched." }[ev]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
