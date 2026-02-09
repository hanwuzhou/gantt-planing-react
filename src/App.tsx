import React from 'react';
import './App.css';
import { BrowserRouter, Route, Switch } from "react-router-dom";
import { GanttDemo } from "./component/gantt-task/gantt/gantt-demo";
import { NetworkPlanningPage } from "./component/gantt-task/gantt/NetworkPlanningPage";
import { NetworkPlanningToolbar } from "./component/gantt-task/gantt/NetworkPlanningToolbar";
import { ToolbarGanttProvider } from "./component/gantt-task/gantt/ToolbarGanttContext";
import "./component/gantt-task/gantt/network-planning-toolbar.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ToolbarGanttProvider>
          <header className="App-toolbar">
            <NetworkPlanningToolbar />
          </header>
          <main className="App-main">
            <Switch>
              <Route exact path="/" component={GanttDemo} />
              <Route path="/network-diagram" component={NetworkPlanningPage} />
            </Switch>
          </main>
        </ToolbarGanttProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
