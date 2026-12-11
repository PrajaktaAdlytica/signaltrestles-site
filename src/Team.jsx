import React from "react";
import "./team.css";

const people = [
  {
    "name": "Nadège Toussaint",
    "role": "Public Health Workflow Lead",
    "bio": "Maps how investigation teams put a signal in context before deciding whether it warrants follow-up.",
    "image": "/team-portraits/nadege-toussaint.jpg"
  },
  {
    "name": "Mateo Llerena",
    "role": "Data Methods Lead",
    "bio": "Defines how coverage gaps, source changes, and uncertainty stay visible as evidence is compared.",
    "image": "/team-portraits/mateo-llerena.jpg"
  },
  {
    "name": "Daniela Bohórquez",
    "role": "Information Designer",
    "bio": "Designs the atlas and review views so a colleague can follow an investigation back to its source notes.",
    "image": "/team-portraits/daniela-bohorquez.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-signaltrestle" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Miami, USA</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the SignalTrestle team</Heading>
          <p>The perspectives behind SignalTrestle’s research into how public-health teams investigate ambiguous signals.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
