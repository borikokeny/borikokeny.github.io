import { Link } from "react-router-dom";
import "../styles/home.css";
import ghanaBeads from "../images/Ghana_beads.jpg";
import fffDisplay from "../images/FFF_display_small.jpg";
import bidifyDesktop from "../images/Bidify-desktop.jpg";

export default function Home() {
  return (
    <main className="home-page">
      {/* HERO */}
      <section className="home-hero">
        <div className="container">
          <div className="home-intro-grid">
            <div className="home-intro-main">
              <p className="home-eyebrow">HELLO, I'M</p>

              <h1 className="home-title">
                B<span className="accent">o</span>ri Kokeny
              </h1>

              <h2 className="home-subtitle">
                Turning ideas into products,
                <br />
                experiences and solutions.
              </h2>

              <p className="home-description">
                I'm a product-minded professional with a background in product
                development, international sourcing and business, now combining
                that experience with my growing skills in frontend development.
              </p>

              <p className="home-description">
                Over the years, I've worked across different stages of bringing
                products to life — from the first ideas and material selection
                to supplier relationships, production and the finished product.
              </p>

              <p className="home-description">
                Today, I'm looking to bring this experience, together with my
                digital skills and practical approach, into a new professional
                opportunity.
              </p>

              <div className="hero-meta">
                <span>20+ years of business experience</span>
                <span className="meta-separator">·</span>
                <span>Based in Fredrikstad, Norway</span>
              </div>

              <div className="hero-buttons">
                <Link to="/contact" className="btn btn-dark">
                  Get in touch <span>→</span>
                </Link>
              </div>
            </div>

            <aside className="home-intro-sidebar">
              <span className="section-label">CURRENTLY LOOKING FOR</span>

              <h3>New opportunities</h3>

              <p>
                I'm interested in roles where I can combine experience,
                curiosity and practical problem-solving.
              </p>

              <div className="sidebar-roles">
                <span>Product Development</span>
                <span>Purchasing & Sourcing</span>
                <span>Frontend Development</span>
              </div>

              <div className="sidebar-location">
                <span className="section-label">LOCATION</span>
                <p>Fredrikstad, Norway & beyond</p>
              </div>

              <div className="sidebar-location">
                <span className="section-label">AVAILABILITY</span>
                <p>Available from 2027</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL STORY */}
      <section className="home-story">
        <div className="container home-story-grid">
          <div className="home-story-heading">
            <span className="section-label">WHERE IT ALL STARTED</span>

            <h2>More than 20 years of turning ideas into reality.</h2>
          </div>

          <div className="home-story-content">
            <p>
              From 1998 to 2018, I was part of a business in Budapest
              specialising in gemstones, jewellery components and creative
              materials. As co-owner, I was closely involved in product
              development, purchasing and the day-to-day running of the
              business.
            </p>

            <p>
              I worked with international suppliers, explored new materials and
              product opportunities, developed collections and followed products
              from initial ideas through sourcing and production to the
              customer.
            </p>

            <p>
              This experience taught me to look at products from different
              perspectives: creative, practical and commercial. I learned how
              important it is to connect good ideas with the right materials,
              people and processes.
            </p>

            <p>
              More recently, I've expanded my experience into frontend
              development, adding a digital dimension to my background in
              products and business.
            </p>

            <Link to="/about" className="background-link">
              Read more about my journey <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* THREE PROFESSIONAL AREAS */}
      <section className="home-background-areas">
        <div className="container">
          <div className="home-section-heading">
            <span className="section-label">MY PROFESSIONAL BACKGROUND</span>

            <h2>Three areas of expertise, one practical mindset.</h2>

            <p>
              My professional journey has taken me from physical products and
              international business to digital development. Each area has
              shaped the way I approach ideas, challenges and new projects.
            </p>
          </div>

          <div className="home-areas-grid">
            {/* PURCHASING & SOURCING */}
            <article className="home-area-card">
              <img
                src={ghanaBeads}
                alt="Colourful Ghanaian glass and trade beads"
                className="home-area-image"
              />

              <span className="home-area-number">01</span>
              <span className="section-label">PURCHASING & SOURCING</span>

              <h3>Connecting products, people and markets.</h3>

              <p>
                I built relationships with international suppliers, sourced
                materials and products, coordinated purchasing and followed
                production processes. I enjoyed connecting the practical and
                commercial sides of a business.
              </p>

              <Link to="/international-sourcing">
                Explore sourcing <span>→</span>
              </Link>
            </article>

            {/* PRODUCT DESIGN & DEVELOPMENT */}
            <article className="home-area-card">
              <img
                src={fffDisplay}
                alt="Fun Fashion Factory DIY jewellery kit product display"
                className="home-area-image"
              />

              <span className="home-area-number">02</span>
              <span className="section-label">
                PRODUCT DESIGN & DEVELOPMENT
              </span>

              <h3>From an idea to a finished product.</h3>

              <p>
                I developed product concepts, worked with different materials, designed collections, prepared prototypes and followed products through the production process.
              </p>

              <Link to="/physical-products">
                Explore physical products <span>→</span>
              </Link>
            </article>

            {/* FRONTEND DEVELOPMENT */}
            <article className="home-area-card">
              <img
                src={bidifyDesktop}
                alt="Bidify auction platform displayed on a laptop"
                className="home-area-image"
              />

              <span className="home-area-number">03</span>
              <span className="section-label">FRONTEND DEVELOPMENT</span>

              <h3>Bringing ideas into the digital world.</h3>

              <p>
                I build responsive web applications and develop user-focused interfaces using React and modern frontend technologies.
              </p>

              <Link to="/projects">
                Explore digital projects <span>→</span>
              </Link>
            </article>
          </div>

          {/* <div className="home-areas-grid">

            <article className="home-area-card">
              <span className="home-area-number">01</span>
              <span className="section-label">
                PURCHASING & SOURCING
              </span>

              <h3>Connecting products, people and markets.</h3>

              <p>
                International supplier relationships, purchasing,
                sourcing, production coordination and the practical
                side of running a business.
              </p>

              <Link to="/international-sourcing">
                Explore sourcing <span>→</span>
              </Link>
            </article>


            <article className="home-area-card">
              <span className="home-area-number">02</span>
              <span className="section-label">
                PRODUCT DESIGN & DEVELOPMENT
              </span>

              <h3>From an idea to a finished product.</h3>

              <p>
                Developing product concepts, working with materials,
                designing collections, preparing prototypes and
                following products through production.
              </p>

              <Link to="/physical-products">
                Explore physical products <span>→</span>
              </Link>
            </article>


            <article className="home-area-card">
              <span className="home-area-number">03</span>
              <span className="section-label">
                FRONTEND DEVELOPMENT
              </span>

              <h3>Bringing ideas into the digital world.</h3>

              <p>
                Building responsive web applications and user-focused
                interfaces with React and modern frontend technologies.
              </p>

              <Link to="/projects">
                Explore digital projects <span>→</span>
              </Link>
            </article>

          </div> */}

          <p className="home-areas-caption">
            Three areas of expertise, connected by curiosity, practical thinking
            and a passion for creating things that work.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="home-contact">
        <div className="container">
          <span className="section-label">LET'S CONNECT</span>

          <h2>The next chapter starts with a conversation.</h2>

          <p>
            I'm open to new opportunities where I can contribute my experience,
            learn new things and become part of a great team. I'd be happy to
            hear from you.
          </p>

          <div className="contact-availability">
            Available from 2027 · Based in Fredrikstad, Norway
          </div>

          <Link to="/contact" className="btn btn-dark">
            Get in touch <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

// import { Link } from "react-router-dom";
// import "../styles/home.css";

// export default function Home() {
//   return (
//     <main className="home-page">

//       {/* HERO */}
//       <section className="home-hero">
//         <div className="container">
//           <div className="home-intro-grid">

//             <div className="home-intro-main">
//               <p className="home-eyebrow">
//                 HELLO, I'M
//               </p>

//               <h1 className="home-title">
//                 B<span className="accent">o</span>ri Kokeny
//               </h1>

//               <h2 className="home-subtitle">
//                 Turning ideas into products,
//                 <br />
//                 experiences and solutions.
//               </h2>

//               <p className="home-description">
//                 I'm a product-minded professional with a background
//                 in product development, international sourcing and
//                 business, now combining that experience with my
//                 growing skills in frontend development.
//               </p>

//               <p className="home-description">
//                 Over the years, I've worked across different stages
//                 of bringing products to life — from the first ideas
//                 and material selection to supplier relationships,
//                 production and the finished product.
//               </p>

//               <p className="home-description">
//                 Today, I'm looking to bring this experience, together
//                 with my digital skills and practical approach,
//                 into a new professional opportunity.
//               </p>

//               <div className="hero-meta">
//                 <span>20+ years of business experience</span>
//                 <span className="meta-separator">·</span>
//                 <span>Based in Fredrikstad, Norway</span>
//               </div>

//               <div className="hero-buttons">
//                 <Link to="/physical-products" className="btn btn-dark">
//                   Explore my work <span>→</span>
//                 </Link>

//                 <Link to="/contact" className="btn btn-outline-dark">
//                   Get in touch
//                 </Link>
//               </div>
//             </div>

//             <aside className="home-intro-sidebar">
//               <span className="section-label">
//                 CURRENTLY LOOKING FOR
//               </span>

//               <h3>New opportunities</h3>

//               <p>
//                 I'm interested in roles where I can combine
//                 experience, curiosity and practical problem-solving.
//               </p>

//               <div className="sidebar-roles">
//                 <span>Product Development</span>
//                 <span>Purchasing & Sourcing</span>
//                 <span>Frontend Development</span>
//               </div>

//               <div className="sidebar-location">
//                 <span className="section-label">LOCATION</span>
//                 <p>Fredrikstad, Norway & beyond</p>
//               </div>

//               <div className="sidebar-location">
//                 <span className="section-label">AVAILABILITY</span>
//                 <p>Available from 2027</p>
//               </div>
//             </aside>

//           </div>
//         </div>
//       </section>

//       {/* THREE PROFESSIONAL AREAS */}
//       <section className="home-background-areas">
//         <div className="container">

//           <div className="home-section-heading">
//             <span className="section-label">
//               MY PROFESSIONAL BACKGROUND
//             </span>

//             <h2>Three areas of expertise, one practical mindset.</h2>

//             <p>
//               My professional journey has taken me from physical
//               products and international business to digital
//               development. Each area has shaped the way I approach
//               ideas, challenges and new projects.
//             </p>
//           </div>

//           <div className="home-areas-grid">

//             <article className="home-area-card">
//               <span className="home-area-number">01</span>
//               <span className="section-label">
//                 PURCHASING & SOURCING
//               </span>

//               <h3>Connecting products, people and markets.</h3>

//               <p>
//                 International supplier relationships, purchasing,
//                 sourcing, production coordination and the practical
//                 side of running a business.
//               </p>

//               <Link to="/international-sourcing">
//                 Explore sourcing <span>→</span>
//               </Link>
//             </article>

//             <article className="home-area-card">
//               <span className="home-area-number">02</span>
//               <span className="section-label">
//                 PRODUCT DESIGN & DEVELOPMENT
//               </span>

//               <h3>From an idea to a finished product.</h3>

//               <p>
//                 Developing product concepts, working with materials,
//                 designing collections, preparing prototypes and
//                 following products through production.
//               </p>

//               <Link to="/physical-products">
//                 Explore physical products <span>→</span>
//               </Link>
//             </article>

//             <article className="home-area-card">
//               <span className="home-area-number">03</span>
//               <span className="section-label">
//                 FRONTEND DEVELOPMENT
//               </span>

//               <h3>Bringing ideas into the digital world.</h3>

//               <p>
//                 Building responsive web applications and user-focused
//                 interfaces with React and modern frontend technologies.
//               </p>

//               <Link to="/projects">
//                 Explore digital projects <span>→</span>
//               </Link>
//             </article>

//           </div>

//           <p className="home-areas-caption">
//             Three areas of expertise, connected by curiosity,
//             practical thinking and a passion for creating things that work.
//           </p>

//         </div>
//       </section>

//       {/* MY PROFESSIONAL STORY */}
//       <section className="home-story">
//         <div className="container home-story-grid">

//           <div className="home-story-heading">
//             <span className="section-label">
//               WHERE IT ALL STARTED
//             </span>

//             <h2>
//               More than 20 years of turning ideas into reality.
//             </h2>
//           </div>

//           <div className="home-story-content">

//             <p>
//               From 1998 to 2018, I was part of a business in Budapest
//               specialising in gemstones, jewellery components and
//               creative materials. As co-owner, I was closely involved
//               in product development, purchasing and the day-to-day
//               running of the business.
//             </p>

//             <p>
//               I worked with international suppliers, explored new
//               materials and product opportunities, developed
//               collections and followed products from initial ideas
//               through sourcing and production to the customer.
//             </p>

//             <p>
//               This experience taught me to look at products from
//               different perspectives: creative, practical and
//               commercial. I learned how important it is to connect
//               good ideas with the right materials, people and processes.
//             </p>

//             <p>
//               More recently, I've expanded my experience into
//               frontend development, adding a digital dimension
//               to my background in products and business.
//             </p>

//             <Link to="/about" className="background-link">
//               Read more about my journey <span>→</span>
//             </Link>

//           </div>
//         </div>
//       </section>

//       {/* EXPLORE CASE STUDIES */}
//       <section className="home-case-studies">
//         <div className="container">

//           <span className="section-label">
//             A CLOSER LOOK AT MY EXPERIENCE
//           </span>

//           <h2>Explore my work.</h2>

//           <p>
//             I've selected projects from different stages of my
//             professional journey to show some of the things I've
//             worked on, the challenges I've been involved in and
//             the experience I've gained along the way.
//           </p>

//           <p>
//             Take a look at the case studies to discover more about
//             my approach to product development, sourcing and
//             digital solutions.
//           </p>

//           <div className="home-case-links">
//             <Link to="/physical-products">
//               Physical product case studies <span>→</span>
//             </Link>

//             <Link to="/international-sourcing">
//               Sourcing experience <span>→</span>
//             </Link>

//             <Link to="/projects">
//               Digital project case studies <span>→</span>
//             </Link>
//           </div>

//         </div>
//       </section>

//       {/* CONTACT */}
//       <section className="home-contact">
//         <div className="container">

//           <span className="section-label">
//             LET'S CONNECT
//           </span>

//           <h2>
//             The next chapter starts with a conversation.
//           </h2>

//           <p>
//             I'm open to new opportunities where I can contribute
//             my experience, learn new things and become part of
//             a great team. I'd be happy to hear from you.
//           </p>

//           <div className="contact-availability">
//             Available from 2027 · Based in Fredrikstad, Norway
//           </div>

//           <Link to="/contact" className="btn btn-dark">
//             Get in touch <span>→</span>
//           </Link>

//         </div>
//       </section>

//     </main>
//   );
// }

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

//           <div className="hero-grid">

//             {/* INTRODUCTION */}
//             <div className="hero-main">

//               <h1 className="home-title">
//                 B<span className="accent">o</span>ri Kokeny
//               </h1>

//               <h2 className="hero-heading">
//                 Product Development,
//                 <br />
//                 Business Operations
//                 <br />
//                 & Digital Solutions
//               </h2>

//               <p className="hero-tagline">
//                 A versatile professional. A curious mind.
//                 A practical problem-solver.
//               </p>

//               <p className="hero-description">
//                 I bring together 20+ years of business experience,
//                 hands-on product development and a growing expertise
//                 in digital technologies.

//                 I enjoy connecting ideas, people and processes —
//                 turning complex challenges into practical solutions
//                 and making things happen.
//               </p>

//               <div className="hero-meta">
//                 <span>20+ years of experience</span>
//                 <span className="meta-separator">·</span>
//                 <span>Based in Norway</span>
//               </div>

//               <div className="hero-buttons">
//                 <Link to="/projects" className="btn btn-dark">
//                   Explore Digital Projects <span>→</span>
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

//       {/* TWO AREAS OF EXPERTISE */}
//       <section className="home-focus">
//         <div className="container">

//           <div className="focus-heading">
//             <span className="section-label">
//               MY AREAS OF EXPERTISE
//             </span>

//             <h2>Two worlds. One creative mindset.</h2>

//             <p>
//               From physical products to digital experiences,
//               I enjoy bringing ideas to life — combining creative
//               thinking with structure and practical execution.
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
//                 supplier coordination, sampling and
//                 production follow-up.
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
//                 User experience, information architecture,
//                 visual design and frontend development
//                 using modern web technologies.
//               </p>

//               <Link to="/projects" className="focus-link">
//                 Explore digital projects <span>→</span>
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
//               My experience includes international sourcing
//               and purchasing, particularly from China and
//               Southeast Asia, with a focus on pearls,
//               jewellery components and product development.
//             </p>

//             <p>
//               I've also worked with administration, HR-related
//               tasks, data organisation, Excel and coordinating
//               business processes. More recently, I've expanded
//               my skill set into frontend development and
//               digital product creation.
//             </p>

//             <p>
//               I enjoy learning, solving problems and taking
//               responsibility. I'm comfortable working across
//               different disciplines and contributing wherever
//               a combination of structure, creativity and
//               practical thinking is needed.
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
