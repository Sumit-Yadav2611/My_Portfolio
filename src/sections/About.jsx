import { GraduationCap, CodeXml, Database, PanelsTopLeft, ArrowUpRight } from "lucide-react";
import { leetcode } from "@/profile";

const skills = [
  [CodeXml, "Languages", "C++, JavaScript, Python, Java, SQL"],
  [PanelsTopLeft, "Frontend", "React, Next.js, Tailwind CSS, Vite"],
  [Database, "Backend & data", "Node.js, Express, FastAPI, PostgreSQL, MongoDB"],
];

export function About() {
  return (
    <section id="about" className="section wrap split" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">About me<span>.</span></h2>
        <p className="body-copy">
          I like problems where a simple interface hides a tricky engineering decision.
          What happens if five riders tap “Accept” on the same delivery at once?
        </p>
        <p className="body-copy">
          For Tomato Live, I put the order and capacity checks in one database transaction.
          Then I wrote a test that sends five requests at once and checks that only one succeeds.
        </p>
        <p className="body-copy">
          I’ve solved more than 480 problems on LeetCode, including a 75-day streak.
          I ranked 21,626 in JEE Main 2024.
        </p>
        <a className="text-link" href={leetcode} target="_blank" rel="noopener noreferrer">
          LeetCode profile <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="background">
        <div className="skill">
          <GraduationCap />
          <div>
            <h3>National Institute of Technology Patna</h3>
            <p>B.Tech in Computer Science and Engineering</p>
            <p>2024 – 2028 (expected)</p>
          </div>
        </div>
        {skills.map((skill) => {
          const [Icon, title, detail] = skill;
          return (
            <div key={title} className="skill">
              <Icon />
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
