import React, { useState, useEffect, useRef, useCallback } from 'react';
import { simulateProjectUpdate } from "../../utils/simulation";
import { clampRisk, riskIndex, randI } from "../../utils/helpers";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { AlertToast } from "../../components/AlertToast";
import { OverviewTab } from "./tabs/OverviewTab";
import { AnalyticsTab } from "./tabs/AnalyticsTab";
import { AiEngineTab } from "./tabs/AiEngineTab";
import { EventsTab } from "./tabs/EventsTab";

const Dashboard = ({ project: init, onNewProject, onLogout }) => {
  const [project, setProject] = useState(init);
  const [history, setHistory] = useState([{ t: 0, progress: init.progress }]);
  const [alerts, setAlerts] = useState([]);
  const [tick, setTick] = useState(0);
  const [aiOptMsg, setAiOptMsg] = useState("");
  const [activeNav, setActiveNav] = useState("overview");
  const tickRef = useRef(0);

  /* ── Simulation: fires every 3 seconds ── */
  useEffect(() => {
    const id = setInterval(() => {
      setProject(prev => {
        const updated = simulateProjectUpdate(prev);
        tickRef.current += 1;
        setTick(t => t + 1);
        // Append to rolling history (max 40 pts)
        setHistory(h => [...h.slice(-39), { t: tickRef.current, progress: parseFloat(updated.progress.toFixed(1)) }]);
        // Raise alert if a disruptive event was triggered
        if (updated.triggeredEvent) {
          const a = { id: Date.now(), type: updated.triggeredEvent, msg: updated.aiMessage };
          setAlerts(prev => [a, ...prev].slice(0, 5));
          setTimeout(() => setAlerts(prev => prev.filter(x => x.id !== a.id)), 9000);
        }
        return { ...updated, triggeredEvent: null };
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  /* ── AI Optimization: reduce risk, tighten timeline ── */
  const handleOptimize = useCallback(() => {
    setProject(p => ({
      ...p,
      riskLevel: clampRisk(Math.max(0, riskIndex(p.riskLevel) - 1)),
      daysRemaining: Math.max(0, p.daysRemaining - randI(2, 5)),
      aiMessage: "AI detected deviation and re-optimised the project schedule. Risk level reduced.",
    }));
    setAiOptMsg("AI detected deviation and re-optimised project schedule.");
    setTimeout(() => setAiOptMsg(""), 6000);
  }, []);

  const budgetPct = Math.min(100, (project.budgetUsed / project.budget) * 100);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      <Sidebar
        project={project}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        alerts={alerts}
        tick={tick}
        onNewProject={onNewProject}
        onLogout={onLogout}
      />

      <div style={{ flex: 1, overflow: "auto" }}>
        <TopBar project={project} activeNav={activeNav} budgetPct={budgetPct} />

        {/* Alert toasts */}
        <div style={{ position: "fixed", top: "72px", right: "1.5rem", zIndex: 200, display: "flex", flexDirection: "column", gap: "0.5rem", width: "330px" }}>
          {alerts.slice(0, 3).map(a => (
            <AlertToast key={a.id} alert={a} />
          ))}
        </div>

        <main className="page-enter" style={{ padding: "1.75rem 2rem", maxWidth: "1280px" }}>
          {activeNav === "overview" && <OverviewTab project={project} budgetPct={budgetPct} />}
          {activeNav === "analytics" && <AnalyticsTab project={project} history={history} budgetPct={budgetPct} />}
          {activeNav === "ai" && <AiEngineTab project={project} history={history} tick={tick} aiOptMsg={aiOptMsg} handleOptimize={handleOptimize} />}
          {activeNav === "events" && <EventsTab alerts={alerts} />}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
