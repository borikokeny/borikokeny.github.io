
import { Link } from "react-router-dom";
import aboutPortrait from "../images/Bori_portrett.png";
import "../styles/about.css";

export default function About() {
  return (
    <main className="about-page">

      {/* INTRODUCTION */}
      <section className="about-hero">
        <div className="about-intro">
          <p className="about-eyebrow">A LITTLE ABOUT ME</p>

          <h1>
            Ab<span className="accent">o</span>ut me
          </h1>

          <h2>
            Product thinking.
            <br />
            Business understanding.
            <br />
            Digital development.
          </h2>

          <p className="about-lead">
            I'm a product-oriented professional with more than 20 years of
            experience in product development, design, purchasing and business
            operations, combined with formal education and practical experience
            in frontend development.
          </p>

          <p className="about-location">
            Based in Fredrikstad, Norway · Open to opportunities from 2027
          </p>
        </div>

        <figure className="about-portrait">
          <img
            src={aboutPortrait}
            alt="Portrait of Bori Kokeny"
          />
        </figure>
      </section>

      {/* PROFESSIONAL BACKGROUND */}
      <section className="about-story">
        <div className="about-story-heading">
          <p className="about-eyebrow">MY BACKGROUND</p>
          <h2>
            From physical products to digital experiences.
          </h2>
        </div>

        <div className="about-story-content">
          <p>
            My professional journey started in product development and
            international purchasing. For 20 years, I was a co-owner and
            responsible for product development and purchasing at Kreativ
            Ekszer, a retail and wholesale business specialising in beads,
            jewellery components and creative materials.
          </p>

          <p>
            My work covered the entire product journey: developing concepts
            and collections, selecting materials, building supplier
            relationships, negotiating purchases, following up production
            and making sure products were commercially viable.
          </p>

          <p>
            I worked with suppliers across Asia, Africa, South America and
            Europe, building long-term relationships through direct
            collaboration and international trade fairs. My responsibilities
            also included inventory planning, quality control, cost
            calculations and coordination of product and retail projects.
          </p>

          <p>
            This experience gave me a practical understanding of how ideas
            become products, how businesses operate and how creative decisions
            connect with budgets, logistics, customers and the market.
          </p>
        </div>
      </section>

      {/* BUSINESS AND PRODUCT */}
      <section className="about-expertise">
        <div className="about-section-heading">
          <p className="about-eyebrow">BUSINESS & PRODUCT</p>
          <h2>
            Creative ideas backed by commercial thinking.
          </h2>
          <p>
            I enjoy working across disciplines and connecting the creative,
            practical and commercial sides of product development.
          </p>
        </div>

        <div className="about-expertise-grid">
          <article className="about-expertise-card">
            <span>01</span>
            <h3>Product Development</h3>
            <p>
              Developing product concepts, collections and DIY kits, from
              initial ideas and material selection to prototypes,
              specifications and production follow-up.
            </p>
          </article>

          <article className="about-expertise-card">
            <span>02</span>
            <h3>International Sourcing</h3>
            <p>
              International purchasing, supplier relationships, negotiations,
              cost calculations, quality control and coordination of
              purchasing and deliveries.
            </p>
          </article>

          <article className="about-expertise-card">
            <span>03</span>
            <h3>Business Operations</h3>
            <p>
              Commercial planning, assortment development, inventory
              management, pricing, margin awareness and practical
              operational coordination.
            </p>
          </article>

          <article className="about-expertise-card">
            <span>04</span>
            <h3>Project & Team Coordination</h3>
            <p>
              Planning, task coordination, communication and follow-up.
              I enjoy creating structure, keeping projects moving and
              helping people work towards a shared goal.
            </p>
          </article>
        </div>
      </section>

      {/* DIGITAL DEVELOPMENT */}
      <section className="about-digital">
        <div className="about-digital-intro">
          <p className="about-eyebrow">MY DIGITAL JOURNEY</p>
          <h2>
            Bringing the same product mindset into technology.
          </h2>

          <p>
            My interest in digital development grew naturally from my
            experience with products, design and user needs. I completed
            formal education in Front-End Development at Noroff in 2025
            and have continued developing my skills through practical
            projects and collaborative work.
          </p>

          <p>
            I enjoy understanding how a product works as a whole: its
            users, structure, functionality and the technology behind it.
            My business background helps me look beyond the code and
            consider the purpose and value of what we build.
          </p>
        </div>

        <div className="about-digital-projects">
          <article>
            <span className="about-project-year">2026 – present</span>
            <h3>Little Parrot</h3>
            <p>
              Contributing to a science-based microlearning platform
              for female builders, working with video content,
              Remotion, API infrastructure and backend services.
            </p>
          </article>

          <article>
            <span className="about-project-year">2025</span>
            <h3>Wiki / Forum Platform</h3>
            <p>
              Took on Scrum Master responsibilities in a
              multidisciplinary alumni project, coordinating planning,
              tasks and communication while also contributing to REST
              API development and MongoDB.
            </p>
          </article>

          <article>
            <span className="about-project-year">Freelance</span>
            <h3>Client Website</h3>
            <p>
              Developed a responsive website for a real client,
              working with structure, content hierarchy, visual design,
              accessibility and usability.
            </p>
            <a
              href="https://mohacsiandrea.netlify.app"
              target="_blank"
              rel="noreferrer"
            >
              Visit website ↗
            </a>
          </article>
        </div>

        <div className="about-digital-link">
          <Link to="/projects">
            Explore my digital projects <span>→</span>
          </Link>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section className="about-tech">
        <div>
          <p className="about-eyebrow">DIGITAL TOOLKIT</p>
          <h2>Technologies & tools</h2>
          <p>
            My current technical focus is frontend development,
            building responsive and user-centred applications with
            modern web technologies.
          </p>
        </div>

        <div className="about-tech-list">
          <div>
            <strong>Languages & Frameworks</strong>
            <span>
              JavaScript · TypeScript · React · Next.js · Vite
            </span>
          </div>

          <div>
            <strong>Design & Styling</strong>
            <span>
              Figma · CSS · Tailwind CSS · Bootstrap
            </span>
          </div>

          <div>
            <strong>APIs & Databases</strong>
            <span>
              REST API · MongoDB
            </span>
          </div>

          <div>
            <strong>Testing</strong>
            <span>
              Vitest · Playwright · Cypress
            </span>
          </div>

          <div>
            <strong>Tools & Deployment</strong>
            <span>
              Git · GitHub · Netlify
            </span>
          </div>
        </div>
      </section>

      {/* EDUCATION AND LANGUAGES */}
      <section className="about-education">
        <p className="about-eyebrow">EDUCATION & LANGUAGES</p>

        <div className="about-education-item">
          <div>
            <h3>Front-End Development</h3>
            <p>Noroff School of Technology and Digital Media · 2025</p>
          </div>
          <span>
            120 credits · Web development, modern frameworks,
            APIs, testing and user experience.
          </span>
        </div>

        <div className="about-education-item">
          <div>
            <h3>M.A. Scandinavian Studies</h3>
            <p>Eötvös Loránd University · 2007</p>
          </div>
          <span>
            300 credits · Scandinavian Studies and Norwegian Philology.
          </span>
        </div>

        <div className="about-languages">
          <strong>Languages</strong>
          <p>
            Hungarian – Native · Norwegian – C2 · English – Fluent
          </p>
        </div>
      </section>

      {/* PERSONAL */}
      <section className="about-personal">
        <p className="about-eyebrow">BEYOND WORK</p>
        <h2>Curious by nature.</h2>
        <p>
          Outside work, I enjoy sailing, kayaking, cooking and
          exploring the world of science fiction. I like learning
          new things, discovering different perspectives and
          finding inspiration in unexpected places.
        </p>
      </section>

      {/* CONTACT */}
      <section className="about-contact">
        <p className="about-eyebrow">WHAT'S NEXT?</p>
        <h2>
          Different experiences.
          <br />
          New possibilities.
        </h2>

        <p>
          I'm open to full-time, part-time and project-based
          opportunities where I can contribute with my combined
          experience in business, product development and digital
          technologies.
        </p>

        <Link to="/contact" className="about-contact-link">
          Let's get in touch <span>→</span>
        </Link>
      </section>

    </main>
  );
}





// export default function About() {
//   return (
//     <section className="main-content container my-5">
//       <div className="row justify-content-center">
//         <div className="col-lg-9">
//           <h1 className="fw-bold mb-4 text-center">
//             Ab<span className="accent">o</span>ut
//           </h1>

//           <h2 className="mb-3 text-center">
//             Business-aware Front-End Developer
//           </h2>

//           <p className="lead text-center mb-5">
//             Combining product leadership, business strategy, and modern web
//             development.
//           </p>

//           <p className="mb-4">
//             I build digital products that are not only functional, but
//             intentionally designed. With a strong foundation in{" "}
//             <strong>
//               React, JavaScript, and modern front-end architecture
//             </strong>
//             , I focus on creating structured, user-centered applications that
//             balance performance, clarity, and maintainability.
//           </p>

//           <p className="mb-5">
//             Before transitioning into tech, I spent over 20 years leading
//             product development, international sourcing, and strategic growth in
//             the retail and wholesale industry. This experience shaped my systems
//             thinking, decision-making confidence, and ability to understand how
//             products create real business value. Today, I bring that same
//             structured mindset into collaborative development teams.
//           </p>

//           <h4 className="mt-5 mb-3">
//             <strong>Core Stack</strong>
//           </h4>
//           <ul className="mb-5">
//             <li>React · JavaScript · TypeScript · API Integration</li>
//             <li>Next.js · Modern CSS · Tailwind · Bootstrap</li>
//             <li>Testing: Vitest · Playwright · Cypress</li>
//             <li>Git · GitHub · Netlify</li>
//           </ul>

//           <h4 className="mb-3">
//             <strong>Product & Leadership Background</strong>
//           </h4>
//           <p>
//             Former co-manager of a 16+ million NOK retail and wholesale business
//             in the DIY jewelry industry.
//           </p>
//           <ul className="mb-5">
//             <li>1000+ product concepts developed</li>
//             <li>International supplier negotiations and sourcing</li>
//             <li>Budget and personnel responsibility</li>
//             <li>Digital presence and marketing strategy oversight</li>
//           </ul>

//           <h4 className="mb-3">
//             <strong>Education</strong>
//           </h4>

//           <p className="mb-2">
//             <strong>Front-End Development</strong> — Noroff School of Technology
//             and Digital Media
//             <br />
//             Focused on modern web architecture, React ecosystem, API
//             integration, testing, and UX principles.
//           </p>

//           <p>
//             <strong>M.A. Scandinavian Studies</strong> — Eötvös Loránd
//             University
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }
