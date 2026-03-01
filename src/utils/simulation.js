import { rand, randI, riskIndex, clampRisk } from "./helpers";
import { EVENTS, WEATHER_OPTIONS } from "../data/initialProject";

/* ═══════════════════════════════════════════════
   SIMULATION FUNCTION
   Called every 3 seconds to update project state:
   · Progress increases 1–4%
   · Budget used increases 1–3%
   · 30% chance of a random disruptive event
   ═══════════════════════════════════════════════ */
export function simulateProjectUpdate(project) {
  const newProgress = Math.min(100, project.progress + rand(1, 4));
  const budgetDelta = rand(0.01, 0.03) * project.budget;
  const daysRemaining = Math.max(0, Math.round(project.timelineDays * (1 - newProgress / 100)));

  let riskIdx = riskIndex(project.riskLevel);
  let triggeredEvent = null;
  let weather = project.weather;
  let aiMessage = project.aiMessage;

  if (Math.random() < 0.3) {
    // Trigger a random disruptive event and escalate risk
    triggeredEvent = EVENTS[randI(0, EVENTS.length - 1)];
    riskIdx = Math.min(3, riskIdx + 1);
    if (triggeredEvent === "Rain Delay") weather = Math.random() > 0.5 ? "Rainy" : "Stormy";
    aiMessage = {
      "Rain Delay": "Precipitation event detected. Outdoor activities suspended; schedule buffer applied to critical path.",
      "Material Shortage": "Supply chain anomaly identified. AI engine is sourcing alternative vendors and re-routing deliveries.",
      "Equipment Failure": "Sensor fault registered on critical machinery. Maintenance team dispatched; backup unit activated.",
    }[triggeredEvent];
  } else {
    // Positive update — occasionally clear weather
    if (Math.random() < 0.3) weather = WEATHER_OPTIONS[randI(0, 2)];
    aiMessage = [
      "All monitored systems are operating within expected parameters.",
      "Resource allocation is optimised. Budget burn rate remains healthy.",
      "Timeline projection confirmed. On-time delivery probability: 94%.",
      "Structural integrity checks passed. Phase transition approved.",
      "Labour productivity index above baseline. No corrective action required.",
    ][randI(0, 4)];
  }

  return {
    ...project,
    progress: newProgress,
    budgetUsed: Math.min(project.budget, project.budgetUsed + budgetDelta),
    daysRemaining,
    riskLevel: clampRisk(riskIdx),
    weather,
    aiMessage,
    triggeredEvent,
  };
}
