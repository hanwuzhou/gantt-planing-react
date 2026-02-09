import React from "react";

/**
 * 4合一网络图页：顶部导航栏已公用（App 层 NetworkPlanningToolbar），此处仅图表主体
 */
export const NetworkPlanningPage: React.FC = () => {
  return (
    <div className="gantt-demo" style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      <div id="container" style={{ flex: 1, width: "100%", minHeight: 0, background: "#fff" }}>
        <div style={{ padding: 24 }}>
          <p style={{ margin: 0, color: "#666", fontSize: 14 }}>
            甘特图 / 时标网络图 / 双代号 / PERT — 图表主体可在此接入。
          </p>
        </div>
      </div>
    </div>
  );
};
