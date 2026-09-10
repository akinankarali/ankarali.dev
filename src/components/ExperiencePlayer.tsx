"use client";

import { useState } from "react";
import type { Experience } from "@/types/portfolio";

type ExperiencePlayerProps = {
  experience: Experience[];
};

export function ExperiencePlayer({ experience }: ExperiencePlayerProps) {
  const [activeId, setActiveId] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <div className="experience-player">
      <div className="experience-screen" aria-hidden="true">
        <span>PLAYLIST: CAREER.M3U</span>
        <strong>{experience.length} TRACKS / NO SKIPS</strong>
      </div>
      <div className="experience-list">
        {experience.map((item, index) => {
          const isActive = activeId === item.id;

          return (
            <details key={item.id} open={isActive}>
              <summary
                onClick={(event) => {
                  event.preventDefault();
                  setActiveId(item.id);
                }}
              >
                <span className="experience-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="experience-company">
                  <strong>{item.company}</strong>
                  <small>{item.role}</small>
                </span>
                <span className="experience-period">{item.period}</span>
                <span className="experience-toggle" aria-hidden="true">+</span>
              </summary>
              <div className="experience-detail">
                <p>{item.summary}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <p className="experience-tech">{item.technologies.join(" · ")}</p>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
