import { ArrowDown, Linkedin, Mail, MapPin } from "lucide-react";
import {
  siCplusplus, siGithub, siLeetcode, siMongodb, siNodedotjs,
  siPostgresql, siPython, siReact,
} from "simple-icons";
import { Portrait } from "@/Components/Portrait";
import { github, leetcode, linkedin } from "@/profile";

const stack = [
  [siReact, "#09afd6"],
  [siNodedotjs, "#50a245"],
  [siPython, "#3572a5"],
  [siMongodb, "#08934d"],
  [siPostgresql, "#3c6b95"],
  [siCplusplus, "#1267af"],
];

function Brand({ icon, color }) {
  return (
    <svg fill={color ?? "currentColor"} viewBox="0 0 24 24" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="wrap">
      <div className="hero">
        <div className="intro">
          <div className="availability">Open to internships</div>
          <h1>Sumit Yadav<span>.</span></h1>
          <p className="role">Full-Stack Developer</p>
          <p className="intro-copy">
            I’m a Computer Science student at <strong>NIT Patna</strong>. I build
            web apps, AI tools, and real-time systems with React, Node.js, and Python.
          </p>
          <div className="hero-actions">
            <a className="btn btn-blue" href="#projects">View projects <ArrowDown size={18} /></a>
            <a className="btn btn-outline" href="#contact"><Mail size={18} /> Get in touch</a>
          </div>
          <div className="profiles">
            <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
              <Brand icon={siGithub} />
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <Linkedin />
            </a>
            <a href={leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" title="LeetCode">
              <Brand icon={siLeetcode} />
            </a>
            <span><MapPin size={17} /> Patna, India</span>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="stack">
        <span className="stack-label">Tech stack</span>
        <ul>
          {stack.map(([icon, color]) => (
            <li key={icon.slug}><Brand icon={icon} color={color} />{icon.title}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
