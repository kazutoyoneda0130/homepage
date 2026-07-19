import ProjectCard from "./components/ProjectCard";
import { projects } from "./data/projects";
import "./App.css";

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <span className="eyebrow">Portfolio</span>
        <h1>kazuto — Projects</h1>
        <p>個人で開発しているアプリの一覧です。</p>
      </header>

      <main className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </main>
    </div>
  );
}

export default App;
