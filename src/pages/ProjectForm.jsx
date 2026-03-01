import React, { useState } from 'react';
import { initialProject } from "../data/initialProject";

const ProjectForm = ({ onCreated, onSkip }) => {
  const [form, setForm] = useState({ name: "", budget: "", timeline: "", location: "", buildingType: "Commercial Tower" });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const types = ["Commercial Tower", "Residential Complex", "Industrial Facility", "Infrastructure", "Mixed-Use Development", "Healthcare Facility"];

  const handle = (e) => {
    e.preventDefault();
    onCreated({
      ...initialProject,
      name: form.name || initialProject.name,
      budget: parseFloat(form.budget) || initialProject.budget,
      timelineDays: parseInt(form.timeline) || initialProject.timelineDays,
      daysRemaining: parseInt(form.timeline) || initialProject.timelineDays,
      location: form.location || initialProject.location,
      buildingType: form.buildingType,
      budgetUsed: 0,
      progress: 0,
    });
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div className="page-enter" style={{ width: "100%", maxWidth: "640px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}>
          <div style={{ width: "32px", height: "32px", background: "var(--blue)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontFamily: "var(--serif)", fontSize: "1rem" }}>D</span>
          </div>
          <span style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", color: "var(--navy)" }}>DSIS</span>
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.3rem 0.875rem", background: "var(--blue-lt)", borderRadius: "99px", marginBottom: "1rem" }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--blue)" }} />
          <span style={{ fontSize: "0.73rem", fontWeight: 600, color: "var(--blue)", fontFamily: "var(--mono)" }}>NEW PROJECT</span>
        </div>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: "2.2rem", marginBottom: "0.5rem" }}>Initialise a Project</h1>
        <p style={{ color: "var(--slate)", fontSize: "0.875rem", marginBottom: "1.75rem" }}>Configure your monitoring deployment. Leave fields blank to load demo defaults.</p>

        <div className="card" style={{ padding: "2rem" }}>
          <form onSubmit={handle}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text2)", marginBottom: "0.42rem" }}>Project Name</label>
                <input className="field" value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Smart Tower Project" />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text2)", marginBottom: "0.42rem" }}>Total Budget (USD)</label>
                <input className="field" type="number" value={form.budget} onChange={e => set("budget", e.target.value)} placeholder="10,000,000" />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text2)", marginBottom: "0.42rem" }}>Timeline (Days)</label>
                <input className="field" type="number" value={form.timeline} onChange={e => set("timeline", e.target.value)} placeholder="180" />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text2)", marginBottom: "0.42rem" }}>Site Location</label>
                <input className="field" value={form.location} onChange={e => set("location", e.target.value)} placeholder="City, Country" />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text2)", marginBottom: "0.42rem" }}>Building Type</label>
                <select className="field" value={form.buildingType} onChange={e => set("buildingType", e.target.value)}>
                  {types.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div style={{ borderTop: "1px solid var(--border)", marginTop: "1.75rem", paddingTop: "1.5rem", display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
              <button type="button" className="btn-ghost" onClick={onSkip}>Use Demo Defaults</button>
              <button type="submit" className="btn-primary">Create Project →</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProjectForm;
