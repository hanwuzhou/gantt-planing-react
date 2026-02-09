import React, { useRef, useState } from "react";
import { ViewMode } from "../../../types/public-types";
import { TOOLBAR_ICONS } from "./network-planning-toolbar-icons";
import { useToolbarGantt } from "./ToolbarGanttContext";
import type { PanelLayout, ScaleOption } from "./ToolbarGanttContext";

const COLUMN_ITEMS = [
  { id: "wbs", label: "WBS" },
  { id: "name", label: "任务名称" },
  { id: "duration", label: "工期" },
  { id: "start", label: "开始时间" },
  { id: "end", label: "结束时间" },
] as const;

/**
 * 4合一网络图工具栏，与甘特图通过 ToolbarGanttContext 绑定
 */
export const NetworkPlanningToolbar: React.FC = () => {
  const {
    viewMode,
    scale,
    setViewMode,
    setScale,
    panelLayout,
    setPanelLayout,
    canUndo,
    canRedo,
    undo,
    redo,
    save,
    copy,
    cut,
    paste,
    zoomIn,
    zoomOut,
    onDelete,
    onImport,
    onExport,
  } = useToolbarGantt();

  const [flagDate, setFlagDate] = useState("2024-01-01");
  const [forwardDate, setForwardDate] = useState("2024-01-01");
  const [columns, setColumns] = useState(
    COLUMN_ITEMS.reduce((acc, { id }) => ({ ...acc, [id]: true }), {} as Record<string, boolean>)
  );
  const uploadRef = useRef<HTMLInputElement>(null);

  const toggleColumn = (id: string) => {
    setColumns((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleImportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onImport(file);
    e.target.value = "";
  };

  const aiImgSrc =
    typeof process !== "undefined" && process.env?.PUBLIC_URL
      ? `${process.env.PUBLIC_URL}/btn-ai-b9bbbc63.png`
      : "/btn-ai-b9bbbc63.png";

  return (
    <div className="toolbar">
      {/* 视图：甘特图/时标网络图/双代号/PERT + 时标 */}
      <div className="btn-group-wrapper">
        <div className="btn-center">
          <div className="btn-action">
            <div className="btn-group-radio mr-10">
              <div
                className={"btn btn-gantt" + (viewMode === ViewMode.GanttViewer ? " active" : "")}
                title="甘特图"
                onClick={() => setViewMode(ViewMode.GanttViewer)}
                role="button"
              >
                <img src={TOOLBAR_ICONS.gantt} alt="" />
              </div>
              <div
                className={"btn btn-time-scale" + (viewMode === ViewMode.TimeViewer ? " active" : "")}
                title="时标网络图"
                onClick={() => setViewMode(ViewMode.TimeViewer)}
                role="button"
              >
                <img src={TOOLBAR_ICONS.timeScale} alt="" />
              </div>
              <div
                className={"btn btn-double" + (viewMode === ViewMode.AdmViewer ? " active" : "")}
                title="双代号"
                onClick={() => setViewMode(ViewMode.AdmViewer)}
                role="button"
              >
                <img src={TOOLBAR_ICONS.double} alt="" />
              </div>
              <div
                className={"btn btn-pert" + (viewMode === ViewMode.PdmViewer ? " active" : "")}
                title="PERT"
                onClick={() => setViewMode(ViewMode.PdmViewer)}
                role="button"
              >
                <img src={TOOLBAR_ICONS.pert} alt="" />
              </div>
            </div>
            <div className="btn btn-theme mr-10" title="主题">
              <img src={TOOLBAR_ICONS.theme} alt="" />
            </div>
            <div className="btn">
              <select
                className="btn-scale-select"
                value={scale}
                onChange={(e) => setScale(e.target.value as ScaleOption)}
              >
                <option value="day">日</option>
                <option value="week">周</option>
                <option value="month">月</option>
                <option value="quarter">季</option>
                <option value="year">年</option>
              </select>
            </div>
          </div>
          <div className="btn-text">视图</div>
        </div>
      </div>

      {/* 修改：撤销/重做/保存/复制/剪切/粘贴/放大/缩小 */}
      <div className="btn-group-wrapper">
        <div className="btn-center">
          <div className="btn-action">
            <div className="btn-group-multi">
              <div
                className={"btn btn-undo" + (canUndo ? " active" : "")}
                title="撤销"
                onClick={undo}
                role="button"
              >
                <img src={TOOLBAR_ICONS.undo} alt="" />
              </div>
              <div
                className={"btn btn-redo" + (canRedo ? " active" : "")}
                title="重做"
                onClick={redo}
                role="button"
              >
                <img src={TOOLBAR_ICONS.redo} alt="" />
              </div>
              <div className="btn btn-save" title="保存" onClick={save} role="button">
                <img src={TOOLBAR_ICONS.save} alt="" />
              </div>
              <div className="btn btn-copy" title="复制" onClick={copy} role="button">
                <img src={TOOLBAR_ICONS.copy} alt="" />
              </div>
              <div className="btn btn-cut" title="剪切" onClick={cut} role="button">
                <img src={TOOLBAR_ICONS.cut} alt="" />
              </div>
              <div className="btn btn-paste" title="粘贴" onClick={paste} role="button">
                <img src={TOOLBAR_ICONS.paste} alt="" />
              </div>
              <div className="btn btn-plus" title="放大" onClick={zoomIn} role="button">
                <img src={TOOLBAR_ICONS.plus} alt="" />
              </div>
              <div className="btn btn-minus" title="缩小" onClick={zoomOut} role="button">
                <img src={TOOLBAR_ICONS.minus} alt="" />
              </div>
            </div>
          </div>
          <div className="btn-text">修改</div>
        </div>
      </div>

      {/* 操作：显示两边/左/右 + 列配置 + 升级/降级/预测/删除 */}
      <div className="btn-group-wrapper">
        <div className="btn-center">
          <div className="btn-action">
            <div className="btn-group-radio mr-10">
              <div
                className={"btn btn-reset-pl" + (panelLayout === "both" ? " active" : "")}
                title="显示两边"
                onClick={() => setPanelLayout("both" as PanelLayout)}
                role="button"
              >
                <img src={TOOLBAR_ICONS.resetPl} alt="" />
              </div>
              <div
                className={"btn btn-left-pl" + (panelLayout === "left" ? " active" : "")}
                title="显示左侧"
                onClick={() => setPanelLayout("left" as PanelLayout)}
                role="button"
              >
                <img src={TOOLBAR_ICONS.leftPl} alt="" />
              </div>
              <div
                className={"btn btn-right-pl" + (panelLayout === "right" ? " active" : "")}
                title="显示右侧"
                onClick={() => setPanelLayout("right" as PanelLayout)}
                role="button"
              >
                <img src={TOOLBAR_ICONS.rightPl} alt="" />
              </div>
            </div>
            <div className="btn mr-10 btn-column">
              <img src={TOOLBAR_ICONS.column} alt="" />
              <div className="tool-tip w-220">
                <div className="title-column">
                  {COLUMN_ITEMS.map(({ id, label }) => (
                    <div key={id} className="li-item">
                      <input
                        id={id}
                        className="checkbox"
                        type="checkbox"
                        checked={!!columns[id]}
                        onChange={() => toggleColumn(id)}
                      />
                      <label htmlFor={id}>{label}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="btn mr-10 btn-upgrade" title="升级" onClick={() => {}} role="button">
              <img src={TOOLBAR_ICONS.upgrade} alt="" />
            </div>
            <div className="btn mr-10 btn-degrade" title="降级" onClick={() => {}} role="button">
              <img src={TOOLBAR_ICONS.degrade} alt="" />
            </div>
            <div className="btn mr-10 btn-predict" title="开启预测" onClick={() => {}} role="button">
              <img src={TOOLBAR_ICONS.predict} alt="" />
            </div>
            <div className="btn btn-delete" title="删除" onClick={onDelete} role="button">
              <img src={TOOLBAR_ICONS.delete} alt="删除" />
            </div>
          </div>
          <div className="btn-text">操作</div>
        </div>
      </div>

      {/* 基线、标记、前锋线等 */}
      <div className="btn-group-wrapper">
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-baseline">
              <img src={TOOLBAR_ICONS.baseline} alt="" />
            </div>
          </div>
          <div className="btn-text">基线</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-flag">
              <img src={TOOLBAR_ICONS.flag} alt="" />
              <div className="tool-tip w-200">
                <div className="search-box">
                  <input
                    type="search"
                    className="flag-date"
                    value={flagDate}
                    onChange={(e) => setFlagDate(e.target.value)}
                    placeholder="yyyy-MM-dd"
                  />
                  <button type="button" className="search-btn flag-add">
                    确认
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="btn-text">标记</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-forward">
              <img src={TOOLBAR_ICONS.forward} alt="" />
              <div className="tool-tip w-200">
                <div className="search-box">
                  <input
                    type="search"
                    className="forward-date"
                    value={forwardDate}
                    onChange={(e) => setForwardDate(e.target.value)}
                    placeholder="yyyy-MM-dd"
                  />
                  <button type="button" className="search-btn forward-add">
                    确认
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="btn-text">前锋线</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-critical">
              <img src={TOOLBAR_ICONS.critical} alt="" />
            </div>
          </div>
          <div className="btn-text">关键路径</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-task">
              <img src={TOOLBAR_ICONS.task} alt="" />
            </div>
          </div>
          <div className="btn-text">任务</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-summary">
              <img src={TOOLBAR_ICONS.summary} alt="" />
            </div>
          </div>
          <div className="btn-text">摘要</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-milestone">
              <img src={TOOLBAR_ICONS.milestone} alt="" />
            </div>
          </div>
          <div className="btn-text">里程碑</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-import" onClick={() => uploadRef.current?.click()} role="button">
              <img src={TOOLBAR_ICONS.import} alt="" />
              <input
                ref={uploadRef}
                id="uploader-bar"
                type="file"
                style={{ display: "none" }}
                accept=".json,.xlsx"
                onChange={handleImportChange}
              />
            </div>
          </div>
          <div className="btn-text">导入</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-export" title="导出" onClick={onExport} role="button">
              <img src={TOOLBAR_ICONS.export} alt="" />
            </div>
          </div>
          <div className="btn-text">导出</div>
        </div>
        <div className="btn-center mr-10">
          <div className="btn-action">
            <div className="btn btn-ai">
              <img src={aiImgSrc} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
            </div>
          </div>
          <div className="btn-text">AI</div>
        </div>
      </div>
    </div>
  );
};
