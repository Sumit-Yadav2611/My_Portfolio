import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { github } from "@/profile";
import { ChatArt, DeliveryArt, JobsArt, MovieArt, WeatherArt } from "@/Components/ProjectArt";

const projects = [
  {
    name: "JobBuddy AI",
    repo: "JobBuddy-AI",
    Art: JobsArt,
    description: "Compare a resume against job listings to see which skills match and which are missing. Save roles and track applications from submission to offer.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Clerk"],
    url: "https://job-buddy-ai-blue.vercel.app/",
    link: "Live demo",
  },
  {
    name: "CineMatch AI",
    repo: "AI-Movie-Recommender-Streamlit",
    Art: MovieArt,
    description: "Find five movies similar to a favorite using cast, genre, and keyword data from TMDB. Ask Gemini for suggestions based on a mood or genre.",
    stack: ["Python", "Streamlit", "scikit-learn", "Gemini"],
  },
  {
    name: "SumoChat AI",
    repo: "SumoChat-AI",
    Art: ChatArt,
    description: "Ask questions about a PDF, analyze an image, or generate artwork in a single chat. Try it as a guest or sign in to save conversations.",
    stack: ["React", "Node.js", "MongoDB", "Gemini"],
  },
  {
    name: "Tomato Live",
    repo: "Tomato-Live-Order-dispatch-and-live-Tracking-",
    Art: DeliveryArt,
    description: "A delivery backend that matches orders to nearby riders. Database transactions prevent double assignments, and customers get live location and ETA updates.",
    stack: ["Python", "FastAPI", "SQLite", "WebSockets"],
    url: "https://tomato-live-api-production-09c031f5.up.railway.app/docs",
    link: "API docs",
  },
  {
    name: "Weather Hub",
    repo: "Weather-Hub",
    Art: WeatherArt,
    description: "Look up a city by voice or text to compare hourly forecasts, check air quality, and explore weather conditions on an interactive map.",
    stack: ["React", "Tailwind CSS", "Leaflet", "OpenWeather"],
    url: "https://weather-hub-phi.vercel.app/",
    link: "Live demo",
  },
];

function ProjectCard({ project }) {
  const { name, repo, Art, description, stack, url, link } = project;
  const source = `${github}/${repo}`;
  return (
    <article className="project">
      <div className="art"><Art /></div>
      <div className="project-heading">
        <h3>{name}</h3>
        <div>
          <a aria-label={`Code for ${name} on GitHub`} href={source} target="_blank" rel="noopener noreferrer">
            <Github size={17} /> Code
          </a>
          {url && (
            <a aria-label={`${link} for ${name}`} href={url} target="_blank" rel="noopener noreferrer">
              {link} <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
      <p>{description}</p>
      <ul>{stack.map((item) => <li key={item}>{item}</li>)}</ul>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section wrap" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected projects<span>.</span></h2>
        <a className="text-link" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
          All repositories <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="project-grid featured">
        {projects.slice(0, 3).map((project) => <ProjectCard key={project.repo} project={project} />)}
      </div>
      <details className="more-projects">
        <summary>
          <span className="closed-label">Show more projects</span>
          <span className="open-label">Show fewer projects</span>
          <ChevronDown size={18} />
        </summary>
        <div className="project-grid">
          {projects.slice(3).map((project) => <ProjectCard key={project.repo} project={project} />)}
        </div>
      </details>
    </section>
  );
}
