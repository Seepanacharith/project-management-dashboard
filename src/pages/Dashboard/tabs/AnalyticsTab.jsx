import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import { KpiCard } from "../../../components/KpiCard";
import { fmtM } from "../../../utils/helpers";

export const AnalyticsTab = ({ project, history, budgetPct }) => {
  const pieData = [
    { name: "Used", value: parseFloat(budgetPct.toFixed(1)) },
    { name: "Remaining", value: parseFloat((100 - budgetPct).toFixed(1)) },
  ];
  const PIE_COLORS = ["#2563eb", "#dbeafe"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.25rem" }}>
        {/* Line chart */}
        <div className="card" style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
            <div>
              <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem" }}>Progress Over Time</div>
              <div className="section-label" style={{ marginTop: "3px" }}>Construction completion %</div>
            </div>
            <span className="pill" style={{ background: "var(--blue-lt)", color: "var(--blue)", fontSize: "0.7rem" }}>Live</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" />
              <XAxis dataKey="t" hide />
              <YAxis domain={[0, 100]} tick={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fill: "var(--slate)" }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", boxShadow: "var(--shadow-md)" }}
                formatter={v => [`${v}%`, "Progress"]}
                labelStyle={{ color: "var(--slate)" }}
              />
              <Line type="monotone" dataKey="progress" stroke="var(--blue)" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "var(--blue)", stroke: "#fff", strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card" style={{ padding: "1.5rem" }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", marginBottom: "0.25rem" }}>Budget Split</div>
          <div className="section-label" style={{ marginBottom: "1.25rem" }}>Used vs. remaining</div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <PieChart width={200} height={200}>
              <Pie data={pieData} cx={100} cy={100} innerRadius={62} outerRadius={84} dataKey="value" startAngle={90} endAngle={-270} paddingAngle={2}>
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} stroke="none" />)}
              </Pie>
              <text x={100} y={96} textAnchor="middle" fill="var(--navy)" fontFamily="'DM Serif Display', serif" fontSize={22}>{budgetPct.toFixed(0)}%</text>
              <text x={100} y={114} textAnchor="middle" fill="var(--slate)" fontFamily="'DM Mono', monospace" fontSize={10}>USED</text>
            </PieChart>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.25rem" }}>
            {pieData.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--text2)" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: PIE_COLORS[i], flexShrink: 0 }} />
                <span>{d.name}</span>
                <span style={{ marginLeft: "auto", fontWeight: 600, color: "var(--text)" }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "1rem" }}>
        <KpiCard label="Total Budget" value={fmtM(project.budget)} sub="Allocated" icon="💰" color="var(--navy)" bg="var(--bg)" />
        <KpiCard label="Budget Used" value={fmtM(project.budgetUsed)} sub={`${budgetPct.toFixed(1)}% of total`} icon="📊" color="var(--blue)" bg="var(--blue-lt)" />
        <KpiCard label="Budget Remaining" value={fmtM(project.budget - project.budgetUsed)} sub="Available" icon="✅" color="var(--green)" bg="var(--green-lt)" />
        <KpiCard label="Days Elapsed" value={project.timelineDays - project.daysRemaining} sub={`of ${project.timelineDays} total`} icon="🗓" color="var(--amber)" bg="var(--amber-lt)" />
      </div>
    </div>
  );
};
