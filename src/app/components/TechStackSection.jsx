"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Atom, Braces, Cloud, Code2, Database, GitBranch, Globe, Layers,
  Monitor, Palette, Rocket, Server, ShieldCheck, ShoppingBag,
  Smartphone, Sparkles, Terminal, Video, Workflow,
} from "lucide-react";

// Technologies from the supplied CV; no inferred proficiency ratings.
const stackGroups = [
  {
    title: "Frontend & Mobile",
    icon: Code2,
    className: "tech-card-pink",
    skills: [
      { name: "React Native / Expo", icon: Smartphone },
      { name: "React.js / Next.js", icon: Atom },
      { name: "JavaScript (ES6+) / TypeScript", icon: Braces },
      { name: "HTML5 / CSS3", icon: Code2 },
      { name: "Tailwind CSS / Bootstrap", icon: Palette },
      { name: "Material UI / Ant Design", icon: Layers },
      { name: "WordPress / Shopify", icon: ShoppingBag },
    ],
  },
  {
    title: "APIs & Backend",
    icon: Database,
    className: "tech-card-purple",
    skills: [
      { name: "REST API Integration", icon: Workflow },
      { name: "Convex", icon: Layers },
      { name: "Node.js / Express.js", icon: Server },
      { name: "Firebase", icon: Cloud },
      { name: "MongoDB / PostgreSQL", icon: Database },
      { name: "Jitsi Meet", icon: Video },
      { name: "QA & Testing", icon: ShieldCheck },
    ],
  },
  {
    title: "Tools & Workflow",
    icon: Terminal,
    className: "tech-card-lavender",
    skills: [
      { name: "Git / GitHub", icon: GitBranch },
      { name: "EAS Build & Submit", icon: Rocket },
      { name: "App Store / Play Store Publishing", icon: Smartphone },
      { name: "Vercel", icon: Globe },
      { name: "Cursor", icon: Monitor },
      { name: "Claude Code", icon: Terminal },
      { name: "Copilot", icon: Sparkles },
    ],
  },
];

const ease = [0.16, 1, 0.3, 1];

export default function TechStackSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="tech-stack" className="tech-stack-section" aria-labelledby="tech-stack-heading">
      <motion.header
        className="tech-stack-header"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease }}
      >
        <p className="tech-stack-eyebrow">What I know</p>
        <h2 id="tech-stack-heading">My Tech Stack</h2>
        <span className="tech-stack-heading-line" aria-hidden="true" />
      </motion.header>

      <div className="tech-stack-grid">
        {stackGroups.map((group, groupIndex) => {
          const GroupIcon = group.icon;

          return (
            <motion.article
              key={group.title}
              className={`tech-stack-card ${group.className}`}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: groupIndex * 0.1, ease }}
              whileHover={reduceMotion ? {} : { y: -6 }}
            >
              <div className="tech-card-heading">
                <span className="tech-card-icon"><GroupIcon size={27} strokeWidth={1.6} aria-hidden="true" /></span>
                <h3>{group.title}</h3>
              </div>
              <ul className="tech-skill-list">
                {group.skills.map((skill, skillIndex) => {
                  const SkillIcon = skill.icon;

                  return (
                    <li key={skill.name} className="tech-skill-row">
                      <div className="tech-skill-label">
                        <SkillIcon size={16} strokeWidth={1.7} aria-hidden="true" />
                        <span>{skill.name}</span>
                      </div>
                      <span className="tech-skill-track" aria-hidden="true">
                        <motion.span
                          initial={{ scaleX: reduceMotion ? 1 : 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: reduceMotion ? 0 : skillIndex * 0.06, ease }}
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
