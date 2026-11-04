import ProjectsDisplay from "@/features/Projects/ProjectsDisplay";
import HeaderText from "@/features/Projects/HeaderText";
import "./Collections.css";

export default function Projects() {
  return (
    <div className="collection-page">
      <HeaderText />
      <ProjectsDisplay />
      <aside className="collection-footer">
        <p>Have a project in mind? We’d like to hear about it.</p>
        <a href="https://www.instagram.com/akcse_mcgill/" target="_blank" rel="noopener noreferrer">
          Get in touch on Instagram <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </aside>
    </div>
  );
}
