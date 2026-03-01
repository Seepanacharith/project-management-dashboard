import React from 'react';
import { KpiCard } from "../../../components/KpiCard";
import { ProgressRing } from "../../../components/ProgressRing";
import { Building3D } from "../../../components/Building3D";
import { RISK_COLORS, RISK_BG } from "../../../data/initialProject";
import { fmtM } from "../../../utils/helpers";

export const OverviewTab = ({ project, budgetPct }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "1rem" }}>
        <KpiCard label="Total Budget" value={fmtM(project.budget)} sub="Allocated" icon="💰" color="var(--navy)" bg="var(--bg)" />
        <KpiCard label="Budget Used" value={fmtM(project.budgetUsed)} sub={`${budgetPct.toFixed(1)}% consumed`} icon="📊" color="var(--blue)" bg="var(--blue-lt)" />
        <KpiCard label="Days Remaining" value={project.daysRemaining} sub={`of ${project.timelineDays} total`} icon="📅" color="var(--amber)" bg="var(--amber-lt)" />
        <KpiCard label="Risk Level" value={project.riskLevel} sub="Current assessment" icon="⚑" color={RISK_COLORS[project.riskLevel]} bg={RISK_BG[project.riskLevel]} />
        <KpiCard label="Sustainability" value={`${project.sustainabilityScore}/100`} sub="ESG Score" icon="🌱" color="var(--green)" bg="var(--green-lt)" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "1rem" }}>
        {/* Progress */}
        <div className="card" style={{ padding: "1.5rem" }}>
          <div className="section-label" style={{ marginBottom: "1.25rem" }}>Construction Progress</div>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <ProgressRing value={project.progress} size={108} stroke={9} />
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "var(--serif)", fontSize: "1.55rem", color: "var(--blue)", lineHeight: 1 }}>{project.progress.toFixed(0)}%</span>
                <span style={{ fontSize: "0.6rem", color: "var(--slate)", fontFamily: "var(--mono)", letterSpacing: "0.06em" }}>DONE</span>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              {[
                { label: "Phase Completion", val: project.progress, color: "var(--blue)" },
                { label: "Budget Consumed", val: budgetPct, color: budgetPct > 80 ? "var(--red)" : "var(--amber)" },
              ].map(b => (
                <div key={b.label} style={{ marginBottom: "0.875rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.77rem", color: "var(--text2)", marginBottom: "0.32rem" }}>
                    <span>{b.label}</span>
                    <span style={{ fontWeight: 600 }}>{b.val.toFixed(1)}%</span>
                  </div>
                  <div className="prog-track">
                    <div className="prog-fill" style={{ width: `${b.val}%`, background: b.color }} />
                  </div>
                </div>
              ))}
              <span className="pill" style={{ background: "var(--bg)", color: "var(--slate)", fontSize: "0.7rem" }}>{project.daysRemaining}d remaining</span>
            </div>
          </div>
        </div>

        {/* AI Insight */}
        <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column" }}>
          <div className="section-label" style={{ marginBottom: "0.875rem" }}>AI Insight</div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: "0.85rem", color: "var(--text2)", lineHeight: 1.75, padding: "1rem", background: "var(--bg)", borderRadius: "var(--radius-sm)", borderLeft: "3px solid var(--blue)", marginBottom: "1rem" }}>
              {project.aiMessage}
            </div>
            <div style={{ fontSize: "0.73rem", color: "var(--slate)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <span className="live-dot" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--green)", flexShrink: 0 }} />
              AI engine active · updates every 3 s
            </div>
          </div>
        </div>

        {/* 3D Building */}
        <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minWidth: "175px" }}>
          <div className="section-label" style={{ marginBottom: "1rem" }}>3D Preview</div>
          <Building3D progress={project.progress} />
          <div style={{ marginTop: "1.1rem", textAlign: "center" }}>
            <div style={{ fontSize: "0.68rem", color: "var(--slate)", fontFamily: "var(--mono)" }}>STRUCTURAL MODEL</div>
            <div style={{ fontSize: "0.65rem", color: "var(--slate-lt)", fontFamily: "var(--mono)", marginTop: "2px" }}>v2.4 · {project.buildingType}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
