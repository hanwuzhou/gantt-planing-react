import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ScaleMode, ViewMode } from "../../../types/public-types";

export type ScaleOption = "day" | "week" | "month" | "quarter" | "year";
export type PanelLayout = "both" | "left" | "right";

const SCALE_TO_MODE: Record<ScaleOption, ScaleMode> = {
  day: ScaleMode.Day,
  week: ScaleMode.Week,
  month: ScaleMode.Month,
  quarter: ScaleMode.QuarterYear,
  year: ScaleMode.Year,
};
const SCALE_TO_WIDTH: Record<ScaleOption, number> = {
  day: 36,
  week: 144,
  month: 260,
  quarter: 320,
  year: 400,
};

function scaleFromMode(m: ScaleMode): ScaleOption {
  const e = Object.entries(SCALE_TO_MODE).find(([, v]) => v === m);
  return (e?.[0] as ScaleOption) || "day";
}

export interface ToolbarGanttState {
  viewMode: ViewMode;
  scaleMode: ScaleMode;
  scale: ScaleOption;
  columnWidth: number;
  panelLayout: PanelLayout;
  canUndo: boolean;
  canRedo: boolean;
}

export interface ToolbarGanttActions {
  setViewMode: (mode: ViewMode) => void;
  setScale: (scale: ScaleOption) => void;
  setPanelLayout: (layout: PanelLayout) => void;
  undo: () => void;
  redo: () => void;
  save: () => void;
  copy: () => void;
  cut: () => void;
  paste: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  onDelete: () => void;
  onImport: (file: File) => void;
  onExport: () => void;
}

export type ToolbarGanttContextValue = ToolbarGanttState & ToolbarGanttActions;

const defaultState: ToolbarGanttState = {
  viewMode: ViewMode.GanttViewer,
  scaleMode: ScaleMode.Day,
  scale: "day",
  columnWidth: 36,
  panelLayout: "both",
  canUndo: false,
  canRedo: false,
};

const ToolbarGanttContext = createContext<ToolbarGanttContextValue | null>(null);

const MIN_COLUMN_WIDTH = 24;
const MAX_COLUMN_WIDTH = 600;

export const ToolbarGanttProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewModeState] = useState<ViewMode>(defaultState.viewMode);
  const [scale, setScaleState] = useState<ScaleOption>(defaultState.scale);
  const [columnWidth, setColumnWidthState] = useState(defaultState.columnWidth);
  const [panelLayout, setPanelLayout] = useState<PanelLayout>(defaultState.panelLayout);
  const [history, setHistory] = useState<unknown[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [clipboard, setClipboard] = useState<unknown>(null);

  const scaleMode = SCALE_TO_MODE[scale];
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1 && history.length > 0;

  const setViewMode = useCallback((mode: ViewMode) => {
    setViewModeState(mode);
  }, []);

  const setScale = useCallback((s: ScaleOption) => {
    setScaleState(s);
    setColumnWidthState(SCALE_TO_WIDTH[s]);
  }, []);

  const undo = useCallback(() => {
    if (historyIndex <= 0) return;
    setHistoryIndex((i) => i - 1);
  }, [historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    setHistoryIndex((i) => i + 1);
  }, [historyIndex, history.length]);

  const save = useCallback(() => {
    try {
      const data = JSON.stringify({ viewMode, scale, panelLayout }, null, 2);
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "gantt-config.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch (_) {
      console.warn("保存配置失败");
    }
  }, [viewMode, scale, panelLayout]);

  const copy = useCallback(() => {
    setClipboard({ type: "copy", time: Date.now() });
  }, []);

  const cut = useCallback(() => {
    setClipboard({ type: "cut", time: Date.now() });
  }, []);

  const paste = useCallback(() => {
    if (clipboard) {
      console.info("粘贴", clipboard);
    }
  }, [clipboard]);

  const zoomIn = useCallback(() => {
    setColumnWidthState((w) => Math.min(MAX_COLUMN_WIDTH, w + 12));
  }, []);

  const zoomOut = useCallback(() => {
    setColumnWidthState((w) => Math.max(MIN_COLUMN_WIDTH, w - 12));
  }, []);

  const onDelete = useCallback(() => {
    console.info("删除选中");
  }, []);

  const onImport = useCallback((file: File) => {
    console.info("导入", file.name);
  }, []);

  const onExport = useCallback(() => {
    try {
      const data = JSON.stringify({ viewMode, scale }, null, 2);
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "gantt-export.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch (_) {
      console.warn("导出失败");
    }
  }, [viewMode, scale]);

  const value = useMemo<ToolbarGanttContextValue>(
    () => ({
      viewMode,
      scaleMode,
      scale,
      columnWidth,
      panelLayout,
      canUndo,
      canRedo,
      setViewMode,
      setScale,
      setPanelLayout,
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
    }),
    [
      viewMode,
      scaleMode,
      scale,
      columnWidth,
      panelLayout,
      canUndo,
      canRedo,
      setViewMode,
      setScale,
      setPanelLayout,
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
    ]
  );

  return (
    <ToolbarGanttContext.Provider value={value}>
      {children}
    </ToolbarGanttContext.Provider>
  );
};

export function useToolbarGantt(): ToolbarGanttContextValue {
  const ctx = useContext(ToolbarGanttContext);
  if (!ctx) throw new Error("useToolbarGantt must be used within ToolbarGanttProvider");
  return ctx;
}

export function scaleOptionFromMode(mode: ScaleMode): ScaleOption {
  return scaleFromMode(mode);
}
