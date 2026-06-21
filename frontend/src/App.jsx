import "./styles/variables.css";

import { useState } from "react";
import { useTheme } from "./hooks/useTheme";
import { useAuth  } from "./hooks/useAuth";

import Login     from "./pages/Login";
import Sidebar   from "./components/Sidebar";
import Topbar    from "./components/Topbar";
import Dashboard from "./pages/administrator/Dashboard";
import Employee  from "./pages/administrator/Employee";
import Subject from "./pages/administrator/Subject";

export default function App() {
  const { dark, toggleTheme }         = useTheme();
  const { user, login, logout }       = useAuth();
  const [active, setActive]           = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // ── Not logged in → show Login page ──
  if (!user) {
    return (
      <div className={dark ? "dark" : "light"}>
        <Login onLogin={login} />
      </div>
    );
  }

  // ── Logged in → show Dashboard ──
  return (
    <div className={`app-root ${dark ? "dark" : "light"}`}>
      <Sidebar
        open={sidebarOpen}
        active={active}
        onNavigate={setActive}
        user={user}
        onLogout={logout}
      />
      <main className="main-content">
        <Topbar
          active={active}
          dark={dark}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onToggleTheme={toggleTheme}
        />
        {active === "Dashboard" && <Dashboard />}
        {active === "Users" && <Employee />}
        {active === "Subjects" && <Subject />}
      </main>
    </div>
  );
}
