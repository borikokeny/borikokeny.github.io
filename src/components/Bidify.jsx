
import { Link, useLocation } from "react-router-dom";
import { projects } from "../data/projectsData";

import bidifyDesktop from "../images/Bidify-desktop.jpg";
import react from "../images/React.png";
import javascript from "../images/Javascript.png";
import css from "../images/Css.png";
import api from "../images/Api.png";
import html from "../images/Html.png";
import vite from "../images/Vite.png";
import bootstrap from "../images/Bootstrap.jpg";

import "../styles/digital-project.css";

const technologies = [
  { name: "React", image: react },
  { name: "JavaScript", image: javascript },
  { name: "Vite", image: vite },
  { name: "REST API", image: api },
  { name: "CSS", image: css },
  { name: "Bootstrap", image: bootstrap },
  { name: "HTML", image: html },
];

const features = [
  {
    number: "01",
    title: "User accounts",
    description:
      "Users can register, log in and manage their personal profiles.",
  },
  {
    number: "02",
    title: "Credit-based bidding",
    description:
      "Registered users can place bids using credits and participate in auctions.",
  },
  {
    number: "03",
    title: "Auction management",
    description:
      "Users can create and manage their own auction listings.",
  },
  {
    number: "04",
    title: "Bid history",
    description:
      "Bidding activity is tracked so users can follow the progress of auctions.",
  },
  {
    number: "05",
    title: "Search and discovery",
    description:
      "Users can browse available listings and search for items of interest.",
  },
];

const Bidify = () => {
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
          <p className="dp-eyebrow">DIGITAL PROJECT · FRONTEND DEVELOPMENT</p>

          <h1>Bidify</h1>

          <p className="dp-hero-subtitle">
            An online auction platform where users can discover items,
            create listings and compete through credit-based bidding.
          </p>

          <div className="dp-hero-meta">
            <span>React</span>
            <span>JavaScript</span>
            <span>REST API</span>
          </div>

          <div className="dp-hero-links">
            <a
              href="https://bidify-auction.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="dp-button dp-button-dark"
            >
              View live project <span>↗</span>
            </a>

            <a
              href="https://github.com/borikokeny/semester-project-2-resit"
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
            src={bidifyDesktop}
            alt="Bidify online auction platform displayed on desktop"
          />
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="dp-overview">
        <div className="dp-section-heading">
          <p className="dp-eyebrow">01 / PROJECT OVERVIEW</p>
          <h2>Bringing an auction experience online.</h2>
        </div>

        <div className="dp-overview-content">
          <p>
            Bidify is an online auction platform designed to make it easy
            for users to browse listings, participate in auctions and
            manage their own items.
          </p>

          <p>
            The platform includes user authentication, auction creation,
            a credit-based bidding system and bid history. Visitors can
            explore available listings, while registered users can
            participate and manage their activity.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="dp-features">
        <div className="dp-section-heading">
          <p className="dp-eyebrow">02 / FUNCTIONALITY</p>
          <h2>Key features</h2>
          <p>
            The main functionality developed for the auction experience.
          </p>
        </div>

        <div className="dp-feature-grid">
          {features.map((feature) => (
            <article className="dp-feature-card" key={feature.number}>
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
          <p className="dp-eyebrow">03 / TECHNOLOGY</p>
          <h2>Tools behind the project.</h2>
          <p>
            The technologies and tools used to build Bidify.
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
        <p className="dp-eyebrow">EXPLORE BIDIFY</p>
        <h2>Take a closer look.</h2>
        <p>
          Explore the live application or view the source code on GitHub.
        </p>

        <div className="dp-hero-links">
          <a
            href="https://bidify-auction.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="dp-button dp-button-dark"
          >
            Visit live project <span>↗</span>
          </a>

          <a
            href="https://github.com/borikokeny/semester-project-2-resit"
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
          <Link to={prevProject.path} className="dp-nav-item dp-nav-prev">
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
          <Link to={nextProject.path} className="dp-nav-item dp-nav-next">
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

export default Bidify;




// import { Link, useLocation } from "react-router-dom";
// import { projects } from "../data/projectsData";
// import bidifyDesktop from "../images/Bidify-desktop.jpg";
// import react from "../images/React.png";
// import javascript from "../images/Javascript.png";
// import css from "../images/Css.png";
// import api from "../images/Api.png";
// import html from "../images/Html.png";
// import vite from "../images/Vite.png";
// import bootstrap from "../images/Bootstrap.jpg";

// const Bidify = () => {
//   const location = useLocation();

//   const currentIndex = projects.findIndex((p) => p.path === location.pathname);

//   const prevProject = projects[currentIndex - 1];
//   const nextProject = projects[currentIndex + 1];
  
//   return (
//     <section className="project-section d-flex justify-content-center">
//       <div className="container">
//         <div className="row align-items-center">
//           <div className="col-lg-6 mb-4 mb-lg-0">
//             <div className="image-wrapper w-100">
//               <img
//                 src={bidifyDesktop}
//                 alt="Bidify auction platform"
//                 className="img-fluid rounded shadow-sm mb-3 object-fit-cover"
//               />
//             </div>
//           </div>

//           <div className="col-lg-6 d-flex">
//             <div className="project-content w-100">
//               <h2 className="mb-2">Bidify</h2>

//               <p className="fw-semibold mb-1">
//                 Online auction platform built with React.
//               </p>

//               <p className="text-muted">
//                 Users can create auction listings, bid with credits, track bid
//                 history, and manage their profile. Non-registered users may
//                 browse listings.
//               </p>

//               <div className="d-flex flex-wrap gap-2 my-1">
//                 <span className="tech-badge">
//                   <img src={react} alt="React" /> React
//                 </span>

//                 <span className="tech-badge">
//                   <img src={javascript} alt="JavaScript" /> JavaScript
//                 </span>

//                 <span className="tech-badge">
//                   <img src={vite} alt="Vite" /> Vite
//                 </span>

//                 <span className="tech-badge">
//                   <img src={api} alt="API" /> REST API
//                 </span>

//                 <span className="tech-badge">
//                   <img src={css} alt="CSS" /> CSS
//                 </span>

//                 <span className="tech-badge">
//                   <img src={bootstrap} alt="Bootstrap" /> Bootstrap
//                 </span>

//                 <span className="tech-badge">
//                   <img src={html} alt="HTML" /> HTML
//                 </span>
//               </div>

//               <h5 className="mt-1">Key features</h5>
//               <ul className="mt-2">
//                 <li>User authentication (register / login / logout)</li>
//                 <li>Credit-based bidding system</li>
//                 <li>Create and manage auction listings</li>
//                 <li>Bid history tracking</li>
//                 <li>Search functionality</li>
//               </ul>

//               <div className="d-flex gap-4 mt-1">
//                 <a
//                   href="https://bidify-auction.netlify.app/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="fw-semibold text-decoration-none"
//                 >
//                   Live demo →
//                 </a>

//                 <a
//                   href="https://github.com/borikokeny/semester-project-2-resit"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="fw-semibold text-decoration-none"
//                 >
//                   GitHub →
//                 </a>
//               </div>
//             </div>
//           </div>
//           <div className="row">
//             <hr className="my-5" />

//             <div className="project-navigation d-flex justify-content-between align-items-center">
//               {prevProject ? (
//                 <Link to={prevProject.path} className="text-decoration-none">
//                   ← {prevProject.title}
//                 </Link>
//               ) : (
//                 <div />
//               )}

//               <Link to="/projects" className="text-muted text-decoration-none">
//                 All projects
//               </Link>

//               {nextProject ? (
//                 <Link to={nextProject.path} className="text-decoration-none">
//                   {nextProject.title} →
//                 </Link>
//               ) : (
//                 <div />
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Bidify;
