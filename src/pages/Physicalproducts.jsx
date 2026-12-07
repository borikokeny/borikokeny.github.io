
import { Link } from "react-router-dom";
import displayImage from "../images/fff-display.jpg";
import cityQueenImage from "../images/cityqueen-store-wide.jpg";
import erintettekImage from "../images/erintettek-program-overview.png";
import fuzodeImage from "../images/fuzode-be-my-baby.png";
import "../styles/physical-products.css";

const featuredProjects = [
  {
    number: "01",
    category: "PRODUCT DEVELOPMENT · INTERNATIONAL PRODUCTION",
    title: "Fun Fashion Factory - Jewellery DIY Kits",
    description:
      "An international DIY jewellery concept with 48 designs across four product categories. From product range development and kit composition to sampling, production follow-up and sales planning.",
    image: displayImage,
    imageAlt: "Fun Fashion Factory DIY jewellery product display",
    tags: ["Product concept", "DIY kits", "China production"],
    link: "/physical-products/fun-fashion-factory",
  },
  {
    number: "02",
    category: "RETAIL CONCEPT · JEWELLERY DESIGN",
    title: "City Queen - Earrings & Accessories",
    description:
      "An original jewellery and accessories retail concept that grew into two stores in Budapest. I worked across brand development, product design, sourcing, packaging and the in-store experience.",
    image: cityQueenImage,
    imageAlt: "City Queen jewellery store interior",
    tags: ["Retail concept", "Product design", "Visual merchandising"],
    link: "/physical-products/city-queen",
  },
];

const additionalProjects = [
  {
    category: "COMMUNITY · MATERIAL DEVELOPMENT",
    title: "Beads of courage",
    description:
      "A thoughtful bead assortment and material concept for a children's oncology support programme, developed in collaboration with my father.",
    image: erintettekImage,
    imageAlt: "Érintettek Lánca programme materials and bead organisers",
    link: "/physical-products/erintettek-lanca",
  },
  {
    category: "CREATIVE CONCEPT · WORKSHOP COORDINATION",
    title: "Jewellery-making workshops",
    description:
      "A creative workshop initiative bringing together jewellery-making, specialist craft techniques and jewellery photography.",
    image: fuzodeImage,
    imageAlt: "A jewellery-making project from the Fűződe workshop programme",
    link: "/physical-products/fuzode",
  },
];

export default function PhysicalProducts() {
  return (
    <main className="physical-page">
      <section className="physical-hero">
        <div className="physical-hero__content">
          <p className="physical-eyebrow">
            PHYSICAL PRODUCTS · SELECTED EXPERIENCE
          </p>

          <h1>
            From product idea
            <br />
            to <span>market.</span>
          </h1>

          <p className="physical-hero__intro">
            I bring together creative thinking, practical product development
            and commercial experience to turn ideas into products, collections
            and meaningful customer experiences.
          </p>

          <div className="physical-tags">
            <span>Product Development</span>
            <span>Product Design</span>
            <span>International Sourcing</span>
            <span>Retail Concepts</span>
          </div>
        </div>

        <aside className="physical-hero__note">
          <span className="physical-hero__note-label">MY BACKGROUND</span>
          <strong>20+ years</strong>
          <p>
            Working across product development, purchasing, sourcing,
            retail and business operations.
          </p>
        </aside>
      </section>

      <section className="physical-intro">
        <div>
          <p className="physical-eyebrow">A CONNECTED SKILL SET</p>
          <h2>Creative ideas with a practical and commercial perspective.</h2>
        </div>

        <p>
          My experience covers the full journey: understanding customers and
          markets, developing product concepts, selecting materials, working
          with suppliers, preparing production and creating products that make
          sense for both the customer and the business.
        </p>
      </section>

      <section className="physical-featured">
        <div className="physical-section-heading">
          <div>
            <p className="physical-eyebrow">SELECTED PROJECTS</p>
            <h2>Product stories</h2>
          </div>
          <p>
            Two projects showing different sides of my product and retail
            experience.
          </p>
        </div>

        <div className="physical-featured-grid">
          {featuredProjects.map((project) => (
            <article className="physical-project-card" key={project.number}>
              <Link
                to={project.link}
                className="physical-project-card__image"
                aria-label={`View ${project.title} case study`}
              >
                <img src={project.image} alt={project.imageAlt} />
                <span className="physical-project-card__number">
                  {project.number}
                </span>
              </Link>

              <div className="physical-project-card__content">
                <p className="physical-project-category">
                  {project.category}
                </p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="physical-project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link to={project.link} className="physical-card-link">
                  Explore project <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="physical-expertise">
        <div className="physical-section-heading">
          <p className="physical-eyebrow">BEYOND THE PROJECTS</p>
          <h2>What I bring to the process</h2>
        </div>

        <div className="physical-expertise-grid">
          <article>
            <span>01</span>
            <h3>Product thinking</h3>
            <p>
              Research, customer insight, product concepts, range development
              and hands-on prototyping.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Materials & sourcing</h3>
            <p>
              Material evaluation, supplier relationships, purchasing,
              international sourcing and production preparation.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Commercial awareness</h3>
            <p>
              Assortment planning, pricing, packaging, retail presentation
              and understanding business needs.
            </p>
          </article>
        </div>
      </section>

      <section className="physical-additional">
        <div className="physical-section-heading">
          <div>
            <p className="physical-eyebrow">OTHER PROJECTS</p>
            <h2>Collaboration & creativity</h2>
          </div>
          <p>
            Smaller projects that show how product development can also
            support communities, learning and creative experiences.
          </p>
        </div>

        <div className="physical-additional-grid">
          {additionalProjects.map((project) => (
            <article className="physical-small-card" key={project.title}>
              <Link
                to={project.link}
                className="physical-small-card__image"
                aria-label={`View ${project.title} case study`}
              >
                <img src={project.image} alt={project.imageAlt} />
              </Link>

              <div className="physical-small-card__content">
                <p className="physical-project-category">
                  {project.category}
                </p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Link to={project.link} className="physical-card-link">
                  View project <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="physical-sourcing">
        <div>
          <p className="physical-eyebrow">INTERNATIONAL EXPERIENCE</p>
          <h2>International Sourcing & Production</h2>
          <p>
            Explore my experience with international suppliers, material
            sourcing, purchasing and production collaboration.
          </p>
        </div>

        <Link to="/international-sourcing" className="physical-sourcing__link">
          Explore sourcing experience <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}


// // export default function PhysicalProducts() {
// //   return (
// //     <section className="main-content container my-4">
// //       <h1 className="fw-bold mb-2">
// //         Physical Pr<span className="accent">o</span>ducts
// //       </h1>
// //       <p className="text-muted mb-5">
// //         Selected work in product development, design and international sourcing.
// //       </p>
// //       </section>
// //   );
// // }

// import { Link } from "react-router-dom";

// const focusAreas = [
//   {
//     number: "01",
//     title: "Product Research, Development & Design",
//     description:
//       "Turning research, inspiration and market opportunities into original products, collections and creative concepts.",
//     capabilities: [
//       "Market and competitor research",
//       "Product and range development",
//       "Hands-on prototyping",
//       "DIY kits and production preparation",
//     ],
//     projects:
//       "Fun Fashion Factory · Beaded Animals · Original product collections",
//   },
//   {
//     number: "02",
//     title: "International Sourcing & Production",
//     description:
//       "Connecting materials, suppliers and product ideas across international markets.",
//     capabilities: [
//       "International sourcing and supplier selection",
//       "Material research and evaluation",
//       "Purchasing and supplier negotiation",
//       "Production preparation and quality control",
//     ],
//     projects: "Global sourcing experience · Hungary and China production",
//     link: "/international-sourcing",
//     linkLabel: "Explore sourcing & production",
//   },
//   {
//     number: "03",
//     title: "Retail & Commercial Concepts",
//     description:
//       "Developing distinctive product assortments and retail experiences with commercial awareness.",
//     capabilities: [
//       "Retail and product concepts",
//       "Assortment planning and pricing",
//       "Packaging and visual merchandising",
//       "Wholesale and retail product ranges",
//     ],
//     projects: "City Queen · B2B Gemstone Jewellery · Seasonal assortments",
//   },
//   {
//     number: "04",
//     title: "Creative Collaborations & Community Projects",
//     description:
//       "Bringing creative ideas to life through collaboration with publishers, instructors, organisations and other partners.",
//     capabilities: [
//       "Creative project development",
//       "Workshop concepts and coordination",
//       "Material selection for specific users",
//       "Exhibitions and creative collaborations",
//     ],
//     projects: "Érintettek Lánca · Fűződe · Trade fairs and media",
//   },
// ];

// const featuredProjects = [
//   {
//     number: "01",
//     category: "PRODUCT CONCEPT · INTERNATIONAL PRODUCTION",
//     title: "Fun Fashion Factory",
//     description:
//       "An international DIY jewellery concept comprising 48 designs across four product categories. From range architecture and kit composition to sampling, production follow-up and sales planning.",
//     tags: ["Product concept", "DIY kits", "China production"],
//     link: "/physical-products/fun-fashion-factory",
//   },
//   {
//     number: "02",
//     category: "PRODUCT DEVELOPMENT · PRODUCTION DOCUMENTATION",
//     title: "Beaded Animals",
//     description:
//       "DIY seed-bead animal kits developed for a publisher's craft book. My work included creating samples, calculating materials, sourcing components and preparing production and packaging specifications.",
//     tags: ["Prototyping", "Material calculation", "Packaging"],
//   },
//   {
//     number: "03",
//     category: "RETAIL CONCEPT · JEWELLERY DESIGN",
//     title: "City Queen",
//     description:
//       "An original two-store earring and fashion accessories concept in Budapest. I developed the retail concept, designed original models and prototypes, managed sourcing and product development, and created the packaging and store presentation.",
//     tags: ["Retail concept", "Product design", "Visual merchandising"],
//     link: "/physical-products/city-queen",
//   },
// ];

// const additionalProjects = [
//   {
//     title: "B2B Gemstone Jewellery",
//     description:
//       "A fixed range of semi-precious stone jewellery supplied to a wholesale partner over a two-year period in a highly price-sensitive business environment.",
//   },
//   {
//     title: "Érintettek Lánca",
//     description:
//       "A collaborative bead assortment and material concept for a children's support programme, developed together with my father.",
//     link: "/physical-products/erintettek-lanca",
//   },
//   {
//     title: "Fűződe",
//     description:
//       "A creative workshop initiative combining jewellery-making, specialist craft techniques and jewellery photography.",
//       link: "/physical-products/fuzode",
//   },
// ];

// export default function PhysicalProducts() {
//   return (
//     <div className="physical-page">
//       <section className="physical-hero">
//         <p className="physical-eyebrow">PHYSICAL PRODUCTS · PORTFOLIO</p>

//         <h1>Physical Products</h1>

//         <h2>
//           From research and creative concepts to sourcing, production and
//           retail.
//         </h2>

//         <p className="physical-hero-text">
//           My experience spans more than 20 years of hands-on product
//           development, combining creative thinking, material knowledge,
//           international sourcing, prototyping and commercial awareness.
//         </p>

//         <div className="physical-tags">
//           <span>Product Development</span>
//           <span>Product Design</span>
//           <span>International Sourcing</span>
//           <span>Retail Concepts</span>
//         </div>
//       </section>

//       <section className="physical-areas">
//         <div className="physical-section-heading">
//           <p className="physical-eyebrow">AREAS OF EXPERIENCE</p>
//           <h2>Four connected areas of expertise</h2>
//           <p>
//             My work connects the creative, practical and commercial aspects of
//             bringing physical products to market.
//           </p>
//         </div>

//         <div className="physical-area-grid">
//           {focusAreas.map((area) => (
//             <article className="physical-area-card" key={area.number}>
//               <span className="physical-number">{area.number}</span>
//               <h3>{area.title}</h3>
//               <p>{area.description}</p>

//               <ul>
//                 {area.capabilities.map((item) => (
//                   <li key={item}>{item}</li>
//                 ))}
//               </ul>

//               <div className="physical-area-projects">
//                 <span>SELECTED EXPERIENCE</span>
//                 <p>{area.projects}</p>
//               </div>

//               {area.link && (
//                 <Link to={area.link} className="physical-card-link">
//                   {area.linkLabel} <span>→</span>
//                 </Link>
//               )}
//             </article>
//           ))}
//         </div>
//       </section>

//       <section className="physical-process">
//         <div className="physical-section-heading">
//           <p className="physical-eyebrow">MY APPROACH</p>
//           <h2>Understanding the complete product journey</h2>
//           <p>
//             I approach product development as a connected process, where
//             creative ideas, material choices, production possibilities and
//             commercial needs inform each other.
//           </p>
//         </div>

//         <div className="physical-process-grid">
//           {[
//             ["01", "Research", "Market, customer and competitor insights."],
//             [
//               "02",
//               "Concept",
//               "Ideas, product groups and assortment opportunities.",
//             ],
//             [
//               "03",
//               "Sourcing",
//               "Materials, suppliers and commercial evaluation.",
//             ],
//             [
//               "04",
//               "Prototyping",
//               "Hands-on samples and product specifications.",
//             ],
//             ["05", "Production", "Production preparation and quality checks."],
//             ["06", "Market", "Packaging, presentation and commercial context."],
//           ].map(([number, title, text]) => (
//             <article className="physical-process-item" key={number}>
//               <span>{number}</span>
//               <h3>{title}</h3>
//               <p>{text}</p>
//             </article>
//           ))}
//         </div>
//       </section>

//       <section className="physical-featured">
//         <div className="physical-section-heading">
//           <p className="physical-eyebrow">SELECTED PROJECTS</p>
//           <h2>Product stories</h2>
//           <p>
//             A selection of projects illustrating different aspects of my product
//             development and retail experience.
//           </p>
//         </div>

//         <div className="physical-featured-grid">
//           {featuredProjects.map((project) => (
//             <article className="physical-featured-card" key={project.number}>
//               <span className="physical-number">{project.number}</span>

//               <p className="physical-project-category">{project.category}</p>

//               <h3>{project.title}</h3>
//               <p>{project.description}</p>

//               <div className="physical-project-tags">
//                 {project.tags.map((tag) => (
//                   <span key={tag}>{tag}</span>
//                 ))}
//               </div>
//               {project.link && (
//                 <Link to={project.link} className="physical-card-link">
//                   View case study →
//                 </Link>
//               )}
//             </article>
//           ))}
//         </div>
//       </section>

//       <section className="physical-additional">
//         <div className="physical-section-heading">
//           <p className="physical-eyebrow">ADDITIONAL EXPERIENCE</p>
//           <h2>Other projects and collaborations</h2>
//         </div>

//         {/* <div className="physical-additional-grid">
//           {additionalProjects.map((project) => (
//             <article key={project.title}>
//               <h3>{project.title}</h3>
//               <p>{project.description}</p>
//             </article>
//           ))}
//         </div> */}

//         <div className="physical-additional-grid">
//           {additionalProjects.map((project) => (
//             <article key={project.title}>
//               <h3>{project.title}</h3>
//               <p>{project.description}</p>

//               {project.link && (
//                 <Link to={project.link} className="physical-card-link">
//                   View case study <span>→</span>
//                 </Link>
//               )}
//             </article>
//           ))}
//         </div>
//       </section>

//       <section className="physical-cta">
//         <div>
//           <p className="physical-eyebrow">EXPLORE MORE</p>
//           <h2>International Sourcing & Production</h2>
//           <p>
//             Discover my experience in international markets, material sourcing,
//             supplier collaboration and production preparation.
//           </p>
//         </div>

//         <Link to="/international-sourcing" className="physical-cta-link">
//           Explore the experience <span>→</span>
//         </Link>
//       </section>
//     </div>
//   );
// }
