
import { Link, useLocation } from "react-router-dom";
import { projects } from "../data/projectsData";

import jimsDesktop from "../images/Jims-desktop.jpg";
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
    title: "Product discovery",
    description:
      "Users can browse the product catalogue and explore available items.",
  },
  {
    number: "02",
    title: "Live product search",
    description:
      "Search functionality helps users find products quickly and easily.",
  },
  {
    number: "03",
    title: "Product details",
    description:
      "Dedicated product pages provide more information about individual items.",
  },
  {
    number: "04",
    title: "Shopping cart",
    description:
      "Users can add products to their cart, review selections and remove items.",
  },
  {
    number: "05",
    title: "Checkout flow",
    description:
      "A checkout process guides users through the final steps of their shopping journey.",
  },
  {
    number: "06",
    title: "Responsive design",
    description:
      "The interface adapts to different screen sizes and devices.",
  },
];

const Jims = () => {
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

          <h1>Jim's Convenience</h1>

          <p className="dp-hero-subtitle">
            A fully functional e-commerce store designed to provide
            a smooth and accessible online shopping experience.
          </p>

          <div className="dp-hero-meta">
            <span>React</span>
            <span>JavaScript</span>
            <span>REST API</span>
            <span>Tailwind CSS</span>
          </div>

          <div className="dp-hero-links">
            <a
              href="https://jimsconvenience.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="dp-button dp-button-dark"
            >
              View live project <span>↗</span>
            </a>

            <a
              href="https://github.com/borikokeny/Front-End-Frameworks_CA"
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
            src={jimsDesktop}
            alt="Jim's Convenience e-commerce store displayed on desktop"
          />
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="dp-overview">
        <div className="dp-section-heading">
          <p className="dp-eyebrow">01 / PROJECT OVERVIEW</p>
          <h2>Creating a convenient online shopping experience.</h2>
        </div>

        <div className="dp-overview-content">
          <p>
            Jim's Convenience is an e-commerce application built
            with React. The project focuses on creating a clear,
            user-friendly shopping experience where customers can
            discover products, explore individual product pages
            and manage their shopping cart.
          </p>

          <p>
            The application combines product browsing, live search,
            cart functionality and a checkout flow. The interface
            was designed to make the shopping journey straightforward
            across different screen sizes.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="dp-features">
        <div className="dp-section-heading">
          <p className="dp-eyebrow">02 / FUNCTIONALITY</p>
          <h2>Key features</h2>
          <p>
            Core functionality designed around the online shopping journey.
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
          <p className="dp-eyebrow">03 / TECHNOLOGY</p>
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
        <p className="dp-eyebrow">EXPLORE JIM'S CONVENIENCE</p>
        <h2>Take a closer look.</h2>

        <p>
          Explore the live shopping experience or view the source code
          on GitHub.
        </p>

        <div className="dp-hero-links">
          <a
            href="https://jimsconvenience.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="dp-button dp-button-dark"
          >
            Visit live project <span>↗</span>
          </a>

          <a
            href="https://github.com/borikokeny/Front-End-Frameworks_CA"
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

export default Jims;




// import { Link, useLocation } from "react-router-dom";
// import { projects } from "../data/projectsData";
// import jimsDesktop from "../images/Jims-desktop.jpg";
// import react from "../images/React.png";
// import javascript from "../images/Javascript.png";
// import tailwind from "../images/Tailwind.png";
// import css from "../images/Css.png";
// import api from "../images/Api.png";
// import html from "../images/HTML.jpg";
// import vite from "../images/Vite.png";
// import adobe from "../images/Adobe.png";

// const Jims = () => {
//   const location = useLocation();

//   const currentIndex = projects.findIndex((p) => p.path === location.pathname);

//   const prevProject = projects[currentIndex - 1];
//   const nextProject = projects[currentIndex + 1];
//   return (
//     <section className="project-section jim my-5 d-flex justify-content-center">
//       <div className="container">
//         <div className="row align-items-stretch flex-lg-row-reverse">
//           <div className="col-lg-6 mb-4 mb-lg-0">
//             <div className="image-wrapper w-100">
//               <img
//                 src={jimsDesktop}
//                 alt="Jim's Convenience e-commerce store"
//                 className="img-fluid rounded shadow-sm object-fit-cover"
//               />
//             </div>
//           </div>
//           <div className="col-lg-6 d-flex">
//             <div className="project-content w-100">
//               <h2 className="mb-2">Jim&apos;s Convenience</h2>

//               <p className="fw-semibold mb-1">
//                 Fully functional e-commerce store built with React.
//               </p>

//               <p className="text-muted">
//                 A smooth shopping experience with dynamic product pages, live
//                 search, shopping cart functionality, and checkout flow.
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
//                   <img src={tailwind} alt="Tailwind" /> Tailwind
//                 </span>

//                 <span className="tech-badge">
//                   <img src={api} alt="API" /> REST API
//                 </span>

//                 <span className="tech-badge">
//                   <img src={css} alt="CSS" /> CSS
//                 </span>

//                 <span className="tech-badge">
//                   <img src={html} alt="HTML" /> HTML
//                 </span>

//                 <span className="tech-badge">
//                   <img src={adobe} alt="Adobe XD" /> Adobe XD
//                 </span>
//               </div>

//               <h5 className="mt-1">Key features</h5>
//               <ul className="mt-2">
//                 <li>Live product search</li>
//                 <li>Product detail pages</li>
//                 <li>Shopping cart (add / remove items)</li>
//                 <li>Checkout flow</li>
//                 <li>Responsive design</li>
//               </ul>

//               <div className="d-flex gap-4 mt-1">
//                 <a
//                   href="https://jimsconvenience.netlify.app/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="fw-semibold text-decoration-none"
//                 >
//                   Live demo →
//                 </a>

//                 <a
//                   href="https://github.com/borikokeny/Front-End-Frameworks_CA"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="fw-semibold text-decoration-none"
//                 >
//                   GitHub →
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="row">
//           <hr className="my-5" />

//           <div className="project-navigation d-flex justify-content-between align-items-center">
//             {prevProject ? (
//               <Link to={prevProject.path} className="text-decoration-none">
//                 ← {prevProject.title}
//               </Link>
//             ) : (
//               <div />
//             )}

//             <Link to="/projects" className="text-muted text-decoration-none">
//               All projects
//             </Link>

//             {nextProject ? (
//               <Link to={nextProject.path} className="text-decoration-none">
//                 {nextProject.title} →
//               </Link>
//             ) : (
//               <div />
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Jims;
