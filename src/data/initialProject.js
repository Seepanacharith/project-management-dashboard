export const RISK_LEVELS = ["Low", "Moderate", "High", "Critical"];
export const RISK_COLORS = { Low: "#16a34a", Moderate: "#d97706", High: "#ea580c", Critical: "#dc2626" };
export const RISK_BG    = { Low: "#f0fdf4", Moderate: "#fffbeb", High: "#fff7ed", Critical: "#fef2f2" };

export const EVENTS = ["Rain Delay", "Material Shortage", "Equipment Failure"];
export const EVENT_COLORS = {
  "Rain Delay": "#3b82f6",
  "Material Shortage": "#f97316",
  "Equipment Failure": "#ef4444",
};
export const EVENT_ICONS = {
  "Rain Delay": "🌧",
  "Material Shortage": "📦",
  "Equipment Failure": "⚙️",
};

export const WEATHER_OPTIONS = ["Sunny", "Cloudy", "Rainy", "Stormy", "Windy"];
export const WEATHER_ICONS = { Sunny: "☀️", Cloudy: "☁️", Rainy: "🌧️", Stormy: "⛈️", Windy: "💨" };

export const initialProject = {
  name:               "Smart Tower Project",
  budget:             10_000_000,
  budgetUsed:         1_200_000,
  timelineDays:       180,
  daysRemaining:      165,
  progress:           12,
  riskLevel:          "Low",
  weather:            "Sunny",
  sustainabilityScore: 82,
  aiMessage:          "Project is running as planned. No anomalies detected.",
  location:           "Dubai, UAE",
  buildingType:       "Commercial Tower",
};
