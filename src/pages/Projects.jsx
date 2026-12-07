
import { Link } from "react-router-dom";
import ProjectsGrid from "../components/Projectsgrid";
import "../styles/projects.css";

const collaborativeProjects = [
  {
    number: "01",
    name: "Wikiforum",
    type: "Collaborative development",
    description:
      "An AI-driven, white-label wiki platform developed as part of a cross-functional team. I contributed to frontend structure, component logic and UI consistency, while coordinating tasks and collaborating through Git workflows and pull requests.",
    focus: ["React", "REST API", "MongoDB", "Team collaboration"],
  },
  {
    number: "02",
    name: "Bars.com – Bobcat Coding",
    type: "Frontend development",
    description:
      "Contributed to the Bars.com project by developing and maintaining a Bootstrap-based component library. The work focused on reusable components, consistent interfaces and scalable design standards within a collaborative development environment.",
    focus: ["Bootstrap", "Component library", "UI consistency"],
  },
  {
    number: "03",
    name: "Little Parrot",
    type: "Internship · Product development",
    description:
      "Working with a science-based microlearning platform for female builders. My contributions include video production with Remotion and API development, supporting backend endpoints and improving workflows for scalable video creation.",
    focus: ["Remotion", "API development", "Video workflows"],
  },
];

export default function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-hero">
        <div className="projects-container">
          <p className="projects-eyebrow">MY WORK</p>

          <h1 className="projects-title">
            Building ideas
            <br />
            into <span>digital experiences.</span>
          </h1>

          <p className="projects-intro">
            A selection of frontend projects and collaborative work,
            combining technical development, user-focused thinking
            and practical problem-solving.
          </p>
        </div>
      </section>

      <section className="projects-selected">
        <div className="projects-container">
          <div className="projects-section-heading">
            <div>
              <p className="projects-eyebrow">01 / INDEPENDENT WORK</p>
              <h2>Selected projects</h2>
            </div>

            <p>
              Digital products I've designed and developed, from
              concept and structure to implementation.
            </p>
          </div>

          <ProjectsGrid />
        </div>
      </section>

      <section className="projects-collaborative">
        <div className="projects-container">
          <div className="projects-section-heading">
            <div>
              <p className="projects-eyebrow">02 / TEAMWORK</p>
              <h2>Collaborative projects</h2>
            </div>

            <p>
              Working with others has given me experience in shared
              codebases, team workflows and contributing to larger
              product development processes.
            </p>
          </div>

          <div className="collaborative-list">
            {collaborativeProjects.map((project) => (
              <article className="collaborative-card" key={project.number}>
                <div className="collaborative-number">
                  {project.number}
                </div>

                <div className="collaborative-content">
                  <p className="collaborative-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="collaborative-description">
                    {project.description}
                  </p>

                  <div className="collaborative-tags">
                    {project.focus.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-contact">
        <div className="projects-container">
          <p className="projects-eyebrow">WHAT'S NEXT?</p>
          <h2>
            Have something
            <br />
            interesting in mind?
          </h2>
          <p>
            I'm always interested in connecting with people and
            exploring new opportunities.
          </p>

          <Link to="/contact" className="projects-contact-link">
            Let's connect <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}






// import ProjectsGrid from "../components/Projectsgrid";

// export default function Projects() {
//   return (
//     <section className="main-content container my-4">
//       <h1 className="fw-bold mb-2">
//         Pr<span className="accent">o</span>jects
//       </h1>
//       <p className="text-muted mb-5">Selected frontend development work.</p>

//       <ProjectsGrid />

//       <div className="mt-5">
//         <h3 className="mb-4">Collaborative Projects</h3>

//         <div className="mb-4">
//           <h5>Wikiforum</h5>
//           <p className="text-muted">
//             AI-driven white-label wiki platform built in a cross-functional
//             team. Contributed to frontend structure, component logic, and UI
//             consistency, working with Git workflows and pull requests.
//           </p>
//         </div>

//         <div className="mb-4">
//           <h5>Bars.com – Bobcat Coding</h5>
//           <p className="text-muted">
//             Contributed to the bars.com project by developing and maintaining a
//             Bootstrap-based component library, ensuring UI consistency and
//             scalable design standards within a collaborative team environment.
//           </p>
//         </div>

//         <div>
//           <h5>Little Parrot</h5>
//           <p className="text-muted">
//             Contributed to video production and API development for a
//             science-based microlearning platform. Worked with Remotion.dev and
//             supported backend endpoints to improve scalable video creation
//             workflows.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }
