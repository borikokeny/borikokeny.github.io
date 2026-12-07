
import { Link, useLocation } from "react-router-dom";
import { projects } from "../data/projectsData";

import holidazeDesktop from "../images/Holidaze-desktop.jpg";
import react from "../images/React.png";
import javascript from "../images/Javascript.png";
import tailwind from "../images/Tailwind.png";
import css from "../images/Css.png";
import api from "../images/Api.png";
import html from "../images/HTML.jpg";
import vite from "../images/Vite.png";
import adobe from "../images/Adobe.png";

import "../styles/digital-project.css";

const technologies = [
  { name: "React", image: react },
  { name: "JavaScript", image: javascript },
  { name: "Vite", image: vite },
  { name: "Tailwind CSS", image: tailwind },
  { name: "REST API", image: api },
  { name: "CSS", image: css },
  { name: "HTML", image: html },
  { name: "Adobe XD", image: adobe },
];

const features = [
  {
    number: "01",
    title: "Venue discovery",
    description:
      "Customers can browse available accommodation and search for venues that match their needs.",
  },
  {
    number: "02",
    title: "Venue booking",
    description:
      "Customers can make bookings and manage their accommodation reservations.",
  },
  {
    number: "03",
    title: "Venue management",
    description:
      "Venue managers can create listings and manage their accommodation offerings.",
  },
  {
    number: "04",
    title: "Availability & bookings",
    description:
      "Calendar and booking management functionality helps coordinate venue availability.",
  },
  {
    number: "05",
    title: "Role-based authentication",
    description:
      "Different user roles have access to the functionality and permissions relevant to them.",
  },
  {
    number: "06",
    title: "Profile management",
    description:
      "Users can manage their profiles, including avatar validation.",
  },
  {
    number: "07",
    title: "Responsive interface",
    description:
      "A mobile-first design adapts the booking experience to different screen sizes.",
  },
];

const Holidaze = () => {
  const location = useLocation();

  const currentIndex = projects.findIndex(
    (project) => project.path === location.pathname
  );

  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : null;

  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  return (
    <main className="digital-project-page">

      {/* HERO */}
      <section className="dp-hero">
        <div className="dp-hero-content">
          <p className="dp-eyebrow">
            DIGITAL PROJECT · FRONTEND DEVELOPMENT
          </p>

          <h1>Holidaze</h1>

          <p className="dp-hero-subtitle">
            A holiday accommodation booking platform connecting
            customers looking for places to stay with venue managers
            offering accommodation.
          </p>

          <div className="dp-hero-meta">
            <span>React</span>
            <span>JavaScript</span>
            <span>REST API</span>
            <span>Tailwind CSS</span>
          </div>

          <div className="dp-hero-links">
            <a
              href="https://holidaze-rentopia.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="dp-button dp-button-dark"
            >
              View live project <span>↗</span>
            </a>

            <a
              href="https://github.com/borikokeny/Holidaze-Project-Exam-2"
              target="_blank"
              rel="noopener noreferrer"
              className="dp-button dp-button-outline"
            >
              View GitHub <span>↗</span>
            </a>
          </div>
        </div>

        <div className="dp-hero-image">
          <img
            src={holidazeDesktop}
            alt="Holidaze holiday accommodation booking platform displayed on desktop"
          />
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="dp-overview">
        <div className="dp-section-heading">
          <p className="dp-eyebrow">01 / PROJECT OVERVIEW</p>
          <h2>Two user roles. One booking experience.</h2>
        </div>

        <div className="dp-overview-content">
          <p>
            Holidaze is a holiday accommodation booking platform
            built with React. It brings customers and venue managers
            together through an interface designed to support both
            sides of the booking process.
          </p>

          <p>
            Customers can browse and search for venues, check
            availability and make bookings. Venue managers have
            their own role-based interface where they can create
            accommodation listings and manage bookings.
          </p>

          <p>
            The project combines authentication, role-based
            permissions, booking functionality and responsive
            interface design in one application.
          </p>
        </div>
      </section>

      {/* USER ROLES */}
      <section className="dp-features">
        <div className="dp-section-heading">
          <p className="dp-eyebrow">02 / USER EXPERIENCE</p>
          <h2>Designed around two user roles.</h2>
          <p>
            Different users, different needs and dedicated functionality.
          </p>
        </div>

        <div className="dp-feature-grid dp-roles-grid">
          <article className="dp-feature-card">
            <span className="dp-feature-number">01 / CUSTOMER</span>

            <h3>Find and book accommodation.</h3>

            <p>
              Customers can explore venues, search for suitable
              accommodation, check availability and manage their
              bookings.
            </p>
          </article>

          <article className="dp-feature-card">
            <span className="dp-feature-number">02 / VENUE MANAGER</span>

            <h3>Create and manage listings.</h3>

            <p>
              Venue managers can publish accommodation listings,
              manage venue information and keep track of bookings.
            </p>
          </article>
        </div>
      </section>

      {/* FEATURES */}
      <section className="dp-features dp-features-secondary">
        <div className="dp-section-heading">
          <p className="dp-eyebrow">03 / FUNCTIONALITY</p>
          <h2>Key features</h2>
          <p>
            The core functionality supporting the booking platform.
          </p>
        </div>

        <div className="dp-feature-grid">
          {features.map((feature) => (
            <article
              className="dp-feature-card"
              key={feature.number}
            >
              <span className="dp-feature-number">
                {feature.number}
              </span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="dp-technology">
        <div className="dp-section-heading">
          <p className="dp-eyebrow">04 / TECHNOLOGY</p>
          <h2>Tools behind the project.</h2>
          <p>
            Technologies and design tools used to develop the application.
          </p>
        </div>

        <div className="dp-tech-grid">
          {technologies.map((technology) => (
            <div className="dp-tech-item" key={technology.name}>
              <img src={technology.image} alt="" />
              <span>{technology.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT LINKS */}
      <section className="dp-project-cta">
        <p className="dp-eyebrow">EXPLORE HOLIDAZE</p>

        <h2>Take a closer look.</h2>

        <p>
          Explore the booking platform or view the source code
          on GitHub.
        </p>

        <div className="dp-hero-links">
          <a
            href="https://holidaze-rentopia.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="dp-button dp-button-dark"
          >
            Visit live project <span>↗</span>
          </a>

          <a
            href="https://github.com/borikokeny/Holidaze-Project-Exam-2"
            target="_blank"
            rel="noopener noreferrer"
            className="dp-button dp-button-outline"
          >
            GitHub repository <span>↗</span>
          </a>
        </div>
      </section>

      {/* PROJECT NAVIGATION */}
      <section className="dp-navigation">
        {prevProject ? (
          <Link
            to={prevProject.path}
            className="dp-nav-item dp-nav-prev"
          >
            <span>← Previous project</span>
            <strong>{prevProject.title}</strong>
          </Link>
        ) : (
          <div />
        )}

        <Link to="/projects" className="dp-all-projects">
          All projects
        </Link>

        {nextProject ? (
          <Link
            to={nextProject.path}
            className="dp-nav-item dp-nav-next"
          >
            <span>Next project →</span>
            <strong>{nextProject.title}</strong>
          </Link>
        ) : (
          <div />
        )}
      </section>

    </main>
  );
};

export default Holidaze;


// import { Link, useLocation } from "react-router-dom";
// import { projects } from "../data/projectsData";
// import holidazeDesktop from "../images/Holidaze-desktop.jpg";
// import react from "../images/React.png";
// import javascript from "../images/Javascript.png";
// import tailwind from "../images/Tailwind.png";
// import css from "../images/Css.png";
// import api from "../images/Api.png";
// import html from "../images/HTML.jpg";
// import vite from "../images/Vite.png";
// import adobe from "../images/Adobe.png";

// const Holidaze = () => {
//     const location = useLocation();

// const currentIndex = projects.findIndex(
//   (p) => p.path === location.pathname
// );

// const prevProject = projects[currentIndex - 1];
// const nextProject = projects[currentIndex + 1];

//   return (
//     <section className="project-section d-flex justify-content-center holidaze">
//       <div className="container">
//         <div className="row align-items-stretch flex-lg-row-reverse">
//           <div className="col-lg-6 mb-4 mb-lg-0">
//             <div className="image-wrapper w-100">
//               <img
//                 src={holidazeDesktop}
//                 alt="Holidaze booking platform"
//                 className="img-fluid rounded shadow-sm mb-3 object-fit-cover"
//               />
//             </div>
//           </div>
//           <div className="col-lg-6 d-flex">
//             <div className="project-content w-100">
//             <h2 className="mb-2">Holidaze</h2>

//             <p className="fw-semibold mb-1">
//               Holiday accommodation booking platform built with React.
//             </p>

//             <p className="text-muted">
//               Holidaze allows customers to search and book venues, while venue
//               managers can create listings and manage bookings through a
//               role-based interface.
//             </p>

//             <div className="d-flex flex-wrap gap-2 my-1">
//               <span className="tech-badge">
//                 <img src={react} alt="React" /> React
//               </span>

//               <span className="tech-badge">
//                 <img src={javascript} alt="JavaScript" /> JavaScript
//               </span>

//               <span className="tech-badge">
//                 <img src={vite} alt="Vite" /> Vite
//               </span>

//               <span className="tech-badge">
//                 <img src={tailwind} alt="Tailwind" /> Tailwind
//               </span>

//               <span className="tech-badge">
//                 <img src={api} alt="API" /> REST API
//               </span>

//               <span className="tech-badge">
//                 <img src={css} alt="CSS" /> CSS
//               </span>

//               <span className="tech-badge">
//                 <img src={html} alt="HTML" /> HTML
//               </span>

//               <span className="tech-badge">
//                 <img src={adobe} alt="Adobe XD" /> Adobe XD
//               </span>
//             </div>

//             <h5 className="mt-1">Key features</h5>

//             <ul className="mt-2">
//               <li>
//                 <strong>Customer role</strong> – browse, search and book venues
//               </li>
//               <li>
//                 <strong>Venue manager role</strong> – create and manage listings
//               </li>
//               <li>Availability calendar and booking management</li>
//               <li>Role-based authentication and permissions</li>
//               <li>Profile and avatar validation</li>
//               <li>Responsive mobile-first design</li>
//             </ul>

//             <div className="d-flex gap-4 mt-1">
//               <a
//                 href="https://holidaze-rentopia.netlify.app/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="fw-semibold text-decoration-none"
//               >
//                 Live demo →
//               </a>

//               <a
//                 href="https://github.com/borikokeny/Holidaze-Project-Exam-2"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="fw-semibold text-decoration-none"
//               >
//                 GitHub →
//               </a>
//             </div>
//           </div>
//         </div>
//         </div>
//         <div className="row">
// <hr className="my-5" />

// <div className="project-navigation d-flex justify-content-between align-items-center">

//   {prevProject ? (
//     <Link to={prevProject.path} className="text-decoration-none">
//       ← {prevProject.title}
//     </Link>
//   ) : <div />}

//   <Link to="/projects" className="text-muted text-decoration-none">
//     All projects
//   </Link>

//   {nextProject ? (
//     <Link to={nextProject.path} className="text-decoration-none">
//       {nextProject.title} →
//     </Link>
//   ) : <div />}

// </div>
//         </div>
//       </div>
            
//     </section>
//   );
// };

// export default Holidaze;