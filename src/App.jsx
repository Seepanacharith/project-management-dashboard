import React, { useState } from 'react';
import LoginPage from "./pages/LoginPage";
import ProjectForm from "./pages/ProjectForm";
import Dashboard from "./pages/Dashboard";
import { GlobalStyles } from "./styles/GlobalStyles";
import { initialProject } from "./data/initialProject";

function App() {
  const [page, setPage] = useState("login");
  const [project, setProject] = useState(null);

  return (
    <>
      <GlobalStyles />
      {page === "login" && <LoginPage onLogin={() => setPage("create")} />}
      {page === "create" && <ProjectForm onCreated={p => { setProject(p); setPage("dashboard"); }} onSkip={() => { setProject(initialProject); setPage("dashboard"); }} />}
      {page === "dashboard" && project && <Dashboard project={project} onNewProject={() => setPage("create")} onLogout={() => { setProject(null); setPage("login"); }} />}
    </>
  );
}

export default App;
