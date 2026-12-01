
import { Link } from "react-router-dom";
import "../styles/home.css";

export default function Home() {
  const expertise = [
    "Business & Operations",
    "Physical Product Development",
    "International Sourcing",
    "Administration & HR",
    "Frontend Development",
  ];

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="container">

          <div className="hero-grid">

            {/* INTRODUCTION */}
            <div className="hero-main">

              <h1 className="home-title">
                B<span className="accent">o</span>ri Kokeny
              </h1>

              <h2 className="hero-heading">
                Product Development,
                <br />
                Business Operations
                <br />
                & Digital Solutions
              </h2>

              <p className="hero-tagline">
                A versatile professional. A curious mind.
                A practical problem-solver.
              </p>

              <p className="hero-description">
                I bring together 20+ years of business experience,
                hands-on product development and a growing expertise
                in digital technologies.

                I enjoy connecting ideas, people and processes —
                turning complex challenges into practical solutions
                and making things happen.
              </p>

              <div className="hero-meta">
                <span>20+ years of experience</span>
                <span className="meta-separator">·</span>
                <span>Based in Norway</span>
              </div>

              <div className="hero-buttons">
                <Link to="/projects" className="btn btn-dark">
                  Explore Digital Projects <span>→</span>
                </Link>

                <Link to="/contact" className="btn btn-outline-dark">
                  Contact
                </Link>
              </div>

            </div>

            {/* EXPERTISE SIDEBAR */}
            <aside className="hero-sidebar">

              <div className="sidebar-top">
                <span className="section-label">
                  OPEN TO OPPORTUNITIES
                </span>

                <h3>Available from 2027</h3>

                <p>
                  Fredrikstad, Norway
                  <br />
                  & beyond
                </p>
              </div>

              <div className="sidebar-expertise">

                <span className="section-label">
                  WHAT I BRING
                </span>

                <ul>
                  {expertise.map((skill, index) => (
                    <li key={index}>
                      <span className="skill-number">
                        0{index + 1}
                      </span>
                      {skill}
                    </li>
                  ))}
                </ul>

              </div>

            </aside>
          </div>
        </div>
      </section>


      {/* TWO AREAS OF EXPERTISE */}
      <section className="home-focus">
        <div className="container">

          <div className="focus-heading">
            <span className="section-label">
              MY AREAS OF EXPERTISE
            </span>

            <h2>Two worlds. One creative mindset.</h2>

            <p>
              From physical products to digital experiences,
              I enjoy bringing ideas to life — combining creative
              thinking with structure and practical execution.
            </p>
          </div>

          <div className="focus-grid">

            {/* PHYSICAL PRODUCTS */}
            <article className="focus-card">

              <div className="focus-card-top">
                <span className="focus-number">01</span>
                <span className="section-label">
                  PHYSICAL PRODUCTS
                </span>
              </div>

              <h3>From concept to production</h3>

              <p>
                Product concepts, collections, design,
                material selection, international sourcing,
                supplier coordination, sampling and
                production follow-up.
              </p>

              <Link to="/physical-products" className="focus-link">
                Explore physical products <span>→</span>
              </Link>

            </article>


            {/* DIGITAL PRODUCTS */}
            <article className="focus-card">

              <div className="focus-card-top">
                <span className="focus-number">02</span>
                <span className="section-label">
                  DIGITAL PRODUCTS
                </span>
              </div>

              <h3>Design thinking meets technology</h3>

              <p>
                User experience, information architecture,
                visual design and frontend development
                using modern web technologies.
              </p>

              <Link to="/projects" className="focus-link">
                Explore digital projects <span>→</span>
              </Link>

            </article>

          </div>
        </div>
      </section>


      {/* PROFESSIONAL BACKGROUND */}
      <section className="home-background">
        <div className="container background-grid">

          <div className="background-heading">
            <span className="section-label">
              BEYOND THE PROJECTS
            </span>

            <h2>
              Experience that connects different worlds.
            </h2>
          </div>

          <div className="background-content">

            <p>
              Throughout my career, I've been involved in running
              and developing a family business with 15 employees,
              as well as co-founding a company in Hong Kong.
            </p>

            <p>
              My experience includes international sourcing
              and purchasing, particularly from China and
              Southeast Asia, with a focus on pearls,
              jewellery components and product development.
            </p>

            <p>
              I've also worked with administration, HR-related
              tasks, data organisation, Excel and coordinating
              business processes. More recently, I've expanded
              my skill set into frontend development and
              digital product creation.
            </p>

            <p>
              I enjoy learning, solving problems and taking
              responsibility. I'm comfortable working across
              different disciplines and contributing wherever
              a combination of structure, creativity and
              practical thinking is needed.
            </p>

            <Link to="/about" className="background-link">
              More about me <span>→</span>
            </Link>

          </div>
        </div>
      </section>


      {/* CONTACT / OPPORTUNITIES */}
      <section className="home-contact">
        <div className="container">

          <span className="section-label">
            LET'S WORK TOGETHER
          </span>

          <h2>Let's create something valuable together.</h2>

          <p>
            I'm open to full-time, part-time and project-based
            opportunities, preferably in Fredrikstad and the
            surrounding area, but happy to explore the right
            opportunity elsewhere in Norway.
          </p>

          <div className="contact-availability">
            Available from 2027 · Based in Norway
          </div>

          <Link to="/contact" className="btn btn-dark">
            Get in Touch <span>→</span>
          </Link>

        </div>
      </section>

    </main>
  );
}


// import { Link } from "react-router-dom";
// import "../styles/home.css";

// export default function Home() {
//   const expertise = [
//     "Business & Operations",
//     "Physical Product Development",
//     "International Sourcing",
//     "Administration & HR",
//     "Frontend Development",
//   ];

//   return (
//     <main className="home-page">

//       {/* HERO SECTION */}
//       <section className="home-hero">
//         <div className="container">

//           {/* <div className="hero-topline">
//             <span className="portfolio-label">
//               BORI KOKENY · PORTFOLIO
//             </span>

//             <span className="availability-label">
//               <span className="availability-dot"></span>
//               Open to opportunities · 2027
//             </span>
//           </div> */}

//           <div className="hero-grid">

//             {/* INTRODUCTION */}
//             <div className="hero-main">

//               <h1 className="home-title">
//                 B<span className="accent">o</span>ri Kokeny
//               </h1>

//               <h2 className="hero-heading">
//                 Product Development
//                 <br />
//                 & Business Operations
//               </h2>

//               <p className="hero-tagline">
//                 A versatile professional. A curious mind.
//                 A practical problem-solver.
//               </p>

//               <p className="hero-description">
//                 I bring together 20 years of business experience,
//                 physical product development and a growing expertise
//                 in digital technologies.

//                 I enjoy turning ideas into practical solutions,
//                 connecting different disciplines and making
//                 things happen.
//               </p>

//               <div className="hero-meta">
//                 <span>20+ years of experience</span>
//                 <span className="meta-separator">·</span>
//                 <span>Based in Norway</span>
//               </div>

//               <div className="hero-buttons">
//                 <Link to="/projects" className="btn btn-dark">
//                   Explore Projects <span>→</span>
//                 </Link>

//                 <Link to="/contact" className="btn btn-outline-dark">
//                   Contact
//                 </Link>
//               </div>

//             </div>

//             {/* EXPERTISE SIDEBAR */}
//             <aside className="hero-sidebar">

//               <div className="sidebar-top">
//                 <span className="section-label">
//                   OPEN TO OPPORTUNITIES
//                 </span>

//                 <h3>Available from 2027</h3>

//                 <p>
//                   Fredrikstad, Norway
//                   <br />
//                   & beyond
//                 </p>
//               </div>

//               <div className="sidebar-expertise">

//                 <span className="section-label">
//                   WHAT I BRING
//                 </span>

//                 <ul>
//                   {expertise.map((skill, index) => (
//                     <li key={index}>
//                       <span className="skill-number">
//                         0{index + 1}
//                       </span>
//                       {skill}
//                     </li>
//                   ))}
//                 </ul>

//               </div>

//             </aside>
//           </div>
//         </div>
//       </section>


//       {/* TWO AREAS OF DEVELOPMENT */}
//       <section className="home-focus">

//         <div className="container">

//           <div className="focus-heading">
//             <span className="section-label">
//               MY AREAS OF EXPERTISE
//             </span>

//             <h2>Two worlds. One creative mindset.</h2>

//             <p>
//               From physical products to digital experiences,
//               I enjoy bringing ideas to life.
//             </p>
//           </div>


//           <div className="focus-grid">

//             {/* PHYSICAL PRODUCTS */}
//             <article className="focus-card">

//               <div className="focus-card-top">
//                 <span className="focus-number">01</span>
//                 <span className="section-label">
//                   PHYSICAL PRODUCTS
//                 </span>
//               </div>

//               <h3>From concept to production</h3>

//               <p>
//                 Product concepts, collections, design,
//                 material selection, international sourcing,
//                 suppliers, samples and production follow-up.
//               </p>

//               <Link to="/physical-products" className="focus-link">
//                 Explore physical products <span>→</span>
//               </Link>

//             </article>


//             {/* DIGITAL PRODUCTS */}
//             <article className="focus-card">

//               <div className="focus-card-top">
//                 <span className="focus-number">02</span>
//                 <span className="section-label">
//                   DIGITAL PRODUCTS
//                 </span>
//               </div>

//               <h3>Design thinking meets technology</h3>

//               <p>
//                 User experience, information structure,
//                 visual design and frontend development
//                 using modern web technologies.
//               </p>

//               <Link to="/digital-products" className="focus-link">
//                 Explore digital products <span>→</span>
//               </Link>

//             </article>

//           </div>
//         </div>
//       </section>


//       {/* PROFESSIONAL BACKGROUND */}
//       <section className="home-background">

//         <div className="container background-grid">

//           <div className="background-heading">
//             <span className="section-label">
//               BEYOND THE PROJECTS
//             </span>

//             <h2>
//               Experience that connects different worlds.
//             </h2>
//           </div>

//           <div className="background-content">

//             <p>
//               Throughout my career, I've been involved in running
//               and developing a family business with 15 employees,
//               as well as co-founding a company in Hong Kong.
//             </p>

//             <p>
//               My background includes managing international
//               sourcing and purchasing, particularly from China
//               and Southeast Asia, with a focus on pearls and
//               jewellery components.
//             </p>

//             <p>
//               I've also worked with HR-related tasks, data
//               organisation, Excel and coordinating various
//               business processes. More recently, I've expanded
//               my skill set into frontend development and
//               digital product creation.
//             </p>

//             <p>
//               I'm curious, eager to learn and happy to take on
//               new challenges. I enjoy connecting different
//               areas of expertise, finding practical solutions
//               and contributing wherever my skills can make
//               a difference.
//             </p>

//             <Link to="/about" className="background-link">
//               More about me <span>→</span>
//             </Link>

//           </div>
//         </div>
//       </section>


//       {/* CONTACT / OPPORTUNITIES */}
//       <section className="home-contact">

//         <div className="container">

//           <span className="section-label">
//             LET'S WORK TOGETHER
//           </span>

//           <h2>Let's create something valuable together.</h2>

//           <p>
//             I'm open to full-time, part-time and project-based
//             opportunities, preferably in Fredrikstad and the
//             surrounding area, but happy to explore the right
//             opportunity elsewhere in Norway.
//           </p>

//           <div className="contact-availability">
//             Available from 2027 · Based in Norway
//           </div>

//           <Link to="/contact" className="btn btn-dark">
//             Get in Touch <span>→</span>
//           </Link>

//         </div>
//       </section>

//     </main>
//   );
// }

// // export default function Home() {
// //   return (
// //     <section className="main-content hero d-flex align-items-center">
// //       <div className="container">
// //         <h1 className="display-3 fw-bold mt-5">
// //           B<span className="accent">o</span>ri Kokeny
// //         </h1>
// //         <h2 className="fw-light mt-3">Business-aware Front-End Developer</h2>

// //         <p className="mt-4 lead">
// //           I design and build structured digital products with a strategic
// //           perspective.
// //         </p>

// //         <div className="mt-4 d-flex gap-4">
// //           <a href="/projects" className="btn btn-dark">
// //             View Projects
// //           </a>

// //           <a href="/contact" className="btn btn-outline-dark">
// //             Contact
// //           </a>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // import { Link } from "react-router-dom";

// // // export default function Home() {
// // //   return (
// // //     <div className="home-page">
// // //       <section className="home-hero">
// // //         <p className="home-eyebrow">
// // //           BORI KOKENY · PORTFOLIO
// // //         </p>

// // //         <h1 className="home-title">
// // //           Product Development &amp; Design
// // //         </h1>

// // //         <h2 className="home-subtitle">
// // //           From the first idea to a product ready for the market.
// // //         </h2>

// // //         <p className="home-description">
// // //           I bring together more than 20 years of experience in
// // //           product development, purchasing and production with
// // //           a background in modern frontend development.

// // //           My work spans creative concepts, product design,
// // //           material selection, international sourcing and
// // //           collaboration with suppliers. I enjoy turning ideas
// // //           into tangible products — and bringing the same
// // //           structured, user-focused thinking to digital products.
// // //         </p>

// // //         <div className="home-tags">
// // //           <span>Product Development</span>
// // //           <span>Product Design</span>
// // //           <span>International Sourcing</span>
// // //           <span>Digital Product Development</span>
// // //         </div>

// // //         <div className="home-links">
// // //           <Link to="/projects">Selected Work <span>→</span></Link>
// // //           <Link to="/about">About Me <span>→</span></Link>
// // //         </div>
// // //       </section>

// // //       <section className="home-focus">
// // //         <article className="home-focus-item">
// // //           <p className="home-focus-label">01 · PHYSICAL PRODUCTS</p>
// // //           <h2>From concept to production</h2>
// // //           <p>
// // //             Product concepts, collections, materials, sourcing,
// // //             samples, quality, packaging and production follow-up.
// // //           </p>
// // //         </article>

// // //         <article className="home-focus-item">
// // //           <p className="home-focus-label">02 · DIGITAL PRODUCTS</p>
// // //           <h2>Design thinking meets technology</h2>
// // //           <p>
// // //             User experience, information structure, visual design
// // //             and frontend development using modern web technologies.
// // //           </p>
// // //         </article>
// // //       </section>
// // //     </div>
// // //   );
// // // }
