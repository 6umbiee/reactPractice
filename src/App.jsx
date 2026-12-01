import { useState } from "react";
import Clock from "./Clock.jsx";
import Nav from "./Nav.jsx";
import QuickNotes from "./QuickNotes.jsx";
import TaskManager from "./TaskManager.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <>
      <Nav activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="content">
        <div
          style={{
            display:
              activeTab === "all" || activeTab === "clock" ? "block" : "none",
          }}
        >
          <Clock />
        </div>
        <div
          style={{
            display:
              activeTab === "all" || activeTab === "tasks" ? "block" : "none",
          }}
        >
          <TaskManager />
        </div>
        <div
          style={{
            display:
              activeTab === "all" || activeTab === "notes" ? "block" : "none",
          }}
        >
          <QuickNotes />
        </div>
      </div>
    </>
  );
}

export default App;
