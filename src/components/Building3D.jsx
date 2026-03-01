import React from 'react';

export const Building3D = ({ progress }) => {
  const floors = 10;
  const filled = Math.round((progress / 100) * floors);
  return (
    <div className="float" style={{ position: "relative", width: "90px" }}>
      <div style={{
        width: "90px",
        background: "linear-gradient(160deg, #e0eaff 0%, #c7d9ff 100%)",
        border: "1.5px solid #bfcfff",
        borderRadius: "3px",
        overflow: "hidden",
        position: "relative",
        boxShadow: "4px 6px 20px rgba(37,99,235,0.16)",
      }}>
        {Array.from({ length: floors }).map((_, i) => {
          const fl = floors - 1 - i;
          const active = fl < filled;
          return (
            <div key={i} style={{ height: "14px", background: active ? "rgba(37,99,235,0.12)" : "rgba(255,255,255,0.28)", borderBottom: "1px solid rgba(191,207,255,0.45)", display: "flex", alignItems: "center", paddingLeft: "5px", gap: "4px" }}>
              {[0, 1, 2].map(w => (
                <div key={w} style={{ width: "17px", height: "8px", background: active ? "rgba(37,99,235,0.3)" : "rgba(203,213,225,0.45)", borderRadius: "1px", transition: "background 0.5s" }} />
              ))}
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.55), transparent)", animation: "scanAnim 2.2s ease-in-out infinite" }} />
      </div>
      <div style={{ width: "16px", height: "135px", background: "linear-gradient(180deg, #bfcfff, #94aff0)", position: "absolute", right: "-15px", top: "2px", transform: "skewY(-35deg)", transformOrigin: "top right", borderRadius: "0 2px 2px 0" }} />
      <div style={{ width: "90px", height: "16px", background: "linear-gradient(135deg, #dbeafe, #bfcfff)", position: "absolute", top: "-8px", left: "8px", transform: "skewX(-35deg)", borderRadius: "2px", border: "1px solid #bfcfff" }} />
    </div>
  );
};
