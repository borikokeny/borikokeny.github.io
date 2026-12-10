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
