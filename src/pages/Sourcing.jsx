import { Link } from "react-router-dom";
import qingdaoVisit from "../images/qingdao-production-visit.png";
import hongKongShowroom from "../images/hong-kong-partner-showroom.png";
import "../styles/sourcing.css";
import yiwuMarket from "../images/yiwu-market.webp";
import beads from "../images/beads.jpg";
import HKShow from "../images/article_page_184726890.webp";
import componentShop from "../images/component-shop.webp";
import chinaMarket from "../images/china-market.webp";
import mineralDisplay from "../images/mineral-display.jpg";
import jadeMaterials from "../images/jade-materials.webp";
import munichShow from "../images/munich-mineral-show.jpg";
import factoryStockSelection from "../images/factory-stock-selection.jpg";

const markets = [
  {
    region: "Asia",
    places: [
      [
        "Hong Kong",
        "Trade fairs, factories, wholesalers and supplier showrooms.",
      ],
      ["Shenzhen, China", "Factory and wholesale supplier visits."],
      [
        "Yiwu, China",
        "Purchasing and supplier relationships at International Trade City.",
      ],
      [
        "Qingdao, China",
        "Manufacturing partner visits, production follow-up and purchasing.",
      ],
      ["Bali, Indonesia", "In-person material sourcing, particularly in Ubud."],
    ],
  },
  {
    region: "Europe",
    places: [
      [
        "Paris, France",
        "Maison&Objet – purchasing, orders and business relationships.",
      ],
      ["Sainte-Marie-aux-Mines, France", "Mineral & Gem – purchasing."],
      ["Munich, Germany", "Munich Mineral Show – exhibiting and purchasing."],
      ["Milan, Italy", "Hobby Show Milano – exhibiting and sourcing."],
    ],
  },
  {
    region: "North America",
    places: [
      [
        "Tucson, USA",
        "Tucson Gem and Mineral Show – purchasing and exhibiting.",
      ],
    ],
  },
  {
    region: "Online sourcing",
    places: [
      ["India", "Glass, silver-foil and lampwork beads, and bags."],
      ["Ghana", "Recycled glass beads."],
      ["Turkey", "Metal crafting wires."],
      ["Pakistan", "Onyx marble handicrafts, himalayan salt lamps."],
      ["Brazil", "Semi precious stones, amethyst geodes, tumbled stones."],
      ["South Africa", "Tumbled semi-precious stones."],
    ],
  },
];

const materials = [
  {
    number: "01",
    title: "Natural stones & minerals",
    text: "Semi-precious stones, gemstones, tumbled stones, amethyst geodes, onyx objects and decorative minerals.",
  },
  {
    number: "02",
    title: "Glass & decorative beads",
    text: "Glass, lampwork, silver-foil, resin and recycled glass beads in a wide range of colours and finishes.",
  },
  {
    number: "03",
    title: "Jewellery components",
    text: "Metal, wood, resin, acrylic, bone, mother-of-pearl, freshwater pearl, porcelain, cinnabar and jewellery findings.",
  },
  {
    number: "04",
    title: "Display & craft materials",
    text: "Product displays, gold and silver leaf, packaging and other creative materials.",
  },
];

const sourcingSteps = [
  {
    number: "01",
    title: "Research",
    text: "Exploring markets, identifying suppliers and comparing product ranges.",
  },
  {
    number: "02",
    title: "Evaluate",
    text: "Assessing samples, materials, colours, dimensions and quality.",
  },
  {
    number: "03",
    title: "Negotiate",
    text: "Discussing prices, minimum quantities, payment and delivery terms.",
  },
  {
    number: "04",
    title: "Purchase",
    text: "Selecting products and quantities, placing orders and following up.",
  },
  {
    number: "05",
    title: "Check",
    text: "Reviewing incoming goods and communicating quality issues when needed.",
  },
];

export default function InternationalSourcing() {
  return (
    <main className="sourcing-page">
      {/* HERO */}

      {/* HERO */}
      <section className="sourcing-hero">
        <div className="sourcing-hero-copy">
          <p className="sourcing-eyebrow">
            SELECTED EXPERIENCE · GLOBAL SOURCING
          </p>

          <h1>
            International Sourcing
            <span> & Production</span>
          </h1>

          <h2>
            Connecting materials, suppliers and product ideas across markets.
          </h2>

          <div className="sourcing-story-content">
            <p className="sourcing-lead">
              For almost 20 years, I was closely involved in sourcing and
              purchasing for a Budapest-based wholesale and retail business
              specialising in gemstones, jewellery components and creative
              materials. My work went far beyond keeping our shops and wholesale
              operation stocked. I also sourced the specific materials and
              components needed to develop and produce our own products, which
              we sold both through our retail channels and to our network of
              wholesale partners.
            </p>

            <p className="sourcing-lead">
              My purchasing responsibilities covered a wide range of products:
              from raw materials and components for our own collections to
              finished jewellery, accessories and decorative items for our chain
              of jewellery and accessories stores. I worked with suppliers from
              all corners of the world, always looking for interesting
              materials, reliable partners and new product opportunities.
            </p>

            <p className="sourcing-lead">
              I travelled extensively to international trade fairs and visited
              factories, workshops, warehouses and showrooms. I negotiated
              prices, discussed shipping options and delivery terms, checked
              product quality, coordinated orders and followed up on production
              and repeat purchases. Building long-term supplier relationships
              and finding the right products at the right price were essential
              parts of my work.
            </p>

            <p className="sourcing-lead">
              Alongside sourcing, I maintained an overview of stock levels,
              purchasing budgets and pricing. This gave me a broader
              understanding of how purchasing decisions affected inventory,
              product costs, margins and the day-to-day running of the business.
            </p>

            <p className="sourcing-lead">
              It was hands-on, international work that combined curiosity, product knowledge, commercial thinking, relationship-building and practical problem-solving. Over the years, I learned to connect the right materials, suppliers and products with the real needs of a growing business.
            </p>
          </div>

          <div className="sourcing-tags">
            <span>Supplier relationships</span>
            <span>Material knowledge</span>
            <span>Purchasing</span>
            <span>Production follow-up</span>
          </div>
        </div>

        <figure className="sourcing-hero-image">
          <img
            src={qingdaoVisit}
            alt="A visit to our manufacturing partner in Qingdao, China"
          />
          <figcaption>
            Qingdao, China · Visiting our manufacturing partner with my father
            and business partner
          </figcaption>
        </figure>
      </section>

      {/* GLOBAL EXPERIENCE */}
      {/* <section className="sourcing-section sourcing-markets">
        <div className="sourcing-section-heading">
          <p className="sourcing-eyebrow">01 · INTERNATIONAL EXPERIENCE</p>
          <h2>Working across markets and supplier networks.</h2>
          <p>
            Building supplier relationships requires more than identifying a
            suitable product. It involves understanding supplier capabilities,
            communicating specifications clearly, discussing commercial terms
            and maintaining consistent follow-up throughout the purchasing
            process. My experience includes both direct, in-person supplier
            contact and ongoing communication with international suppliers
            remotely.
          </p>
        </div>

        <div className="sourcing-market-grid">
          {markets.map((market, index) => (
            <article className="sourcing-market" key={market.region}>
              <span className="sourcing-number">0{index + 1}</span>
              <h3>{market.region}</h3>

              <ul>
                {market.places.map(([name, detail]) => (
                  <li key={name}>
                    <strong>{name}</strong>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="sourcing-image-grid sourcing-asia-gallery">
          <figure>
            <img
              src={componentShop}
              alt="Market corridor with jewellery and craft suppliers in Yiwu, China"
            />
            <figcaption>Yiwu component wholesale outlet</figcaption>
          </figure>

          <figure>
            <img
              src={HKShow}
              alt="Jewellery components and accessories in a supplier shop"
            />
            <figcaption>
              Hong Kong Jewellery & Gem Fair 
            </figcaption>
          </figure>

          <figure>
            <img
              src={munichShow}
              alt="Wholesale market with craft and jewellery suppliers in China"
            />
            <figcaption>Mineral and gemstone exhibition at Munich Mineral Show</figcaption>
          </figure>
        </div>
        
    
      </section> */}

<section className="sourcing-section sourcing-markets">
  <div className="sourcing-section-heading">
    <p className="sourcing-eyebrow">
      01 · INTERNATIONAL EXPERIENCE
    </p>

    <h2>Exploring markets and building supplier relationships.</h2>

    <p>
      I built relationships with suppliers across different countries
      and markets, combining in-person visits with ongoing international
      communication. I attended trade fairs, visited factories,
      workshops, warehouses and showrooms, and explored new products
      and materials firsthand. I discussed product specifications,
      compared suppliers, negotiated commercial terms and followed
      up on orders and deliveries. These experiences helped me build
      a broad international supplier network and develop a practical
      understanding of different markets and sourcing opportunities.
    </p>
  </div>

  <div className="sourcing-market-grid">
    {markets.map((market, index) => (
      <article className="sourcing-market" key={market.region}>
        <span className="sourcing-number">0{index + 1}</span>
        <h3>{market.region}</h3>

        <ul>
          {market.places.map(([name, detail]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </article>
    ))}
  </div>

  <div className="sourcing-image-grid sourcing-asia-gallery">
    <figure>
      <img
        src={componentShop}
        alt="Jewellery components at a wholesale outlet in Yiwu, China"
      />
      <figcaption>Yiwu, China · Jewellery component wholesale outlet</figcaption>
    </figure>

    <figure>
      <img
        src={HKShow}
        alt="Hong Kong Jewellery and Gem Fair"
      />
      <figcaption>
        Hong Kong · Jewellery & Gem Fair
      </figcaption>
    </figure>

    <figure>
      <img
        src={munichShow}
        alt="Mineral and gemstone exhibition at the Munich Mineral Show"
      />
      <figcaption>
        Munich, Germany · Munich Mineral Show
      </figcaption>
    </figure>
  </div>
</section>


      {/* MATERIALS */}
      <section className="sourcing-materials">
        <div className="sourcing-section-heading">
          <p className="sourcing-eyebrow">02 · MATERIALS & PRODUCT KNOWLEDGE</p>
          <h2>Understanding materials, details and possibilities.</h2>
          <p>
            Material selection requires an understanding of more than
            appearance. Weight, finish, consistency, durability, availability
            and suitability for the intended application all influence
            purchasing decisions. Working with different materials and product
            categories has developed my ability to recognise material
            characteristics, compare alternatives and evaluate how individual
            components contribute to a finished product.
          </p>
        </div>

        <div className="sourcing-material-grid">
          {materials.map((material) => (
            <article className="sourcing-material" key={material.number}>
              <span className="sourcing-number">{material.number}</span>
              <h3>{material.title}</h3>
              <p>{material.text}</p>
            </article>
          ))}
        </div>
        <div className="sourcing-image-grid sourcing-material-gallery">
          <figure>
            <img
              src={mineralDisplay}
              alt="Natural minerals and gemstones displayed at a mineral exhibition"
            />
            <figcaption>Natural stones and minerals</figcaption>
          </figure>

          <figure>
            <img
              src={jadeMaterials}
              alt="Decorative jade objects and jewellery materials"
            />
            <figcaption>Jade and decorative materials</figcaption>
          </figure>
        </div>
      </section>

      {/* SOURCING PROCESS */}

      <section className="sourcing-section sourcing-process-section">
        <div className="sourcing-section-heading">
          <p className="sourcing-eyebrow">03 · THE SOURCING PROCESS</p>
          <h2>From first contact to incoming goods.</h2>
          <p>
            Reliable purchasing depends on clear communication, accurate order
            information and consistent follow-up. I consider delivery schedules,
            quantities, agreed specifications and product quality important
            throughout the process. When discrepancies arise, early
            communication and practical problem-solving are essential to finding
            the right solution.
          </p>
        </div>

        <div className="sourcing-process">
          {sourcingSteps.map((step) => (
            <article className="sourcing-process-step" key={step.number}>
              <span className="sourcing-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        {/* COMMERCIAL PERSPECTIVE */}

        <div className="sourcing-commercial">
          <div className="sourcing-commercial-heading">
            <p className="sourcing-eyebrow">COMMERCIAL PERSPECTIVE</p>
            <h3>Product opportunities meet business realities.</h3>
            <p>
              Product sourcing requires balancing creative possibilities with
              commercial considerations. I participated in product selection and
              sourcing recommendations, both independently and in collaboration
              with the business owner, depending on the product category.
            </p>
          </div>

          <div className="sourcing-commercial-layout">
            <figure className="sourcing-commercial-image">
              <img
                src={hongKongShowroom}
                alt="Product displays at a Hong Kong business partner's showroom"
              />
              <figcaption>Hong Kong · Business partner's showroom</figcaption>
            </figure>

            <div className="sourcing-commercial-content">
              <div className="sourcing-commercial-subheading">
                <span className="sourcing-number">01</span>
                <h4>What informs a purchasing decision?</h4>
              </div>

              <div className="sourcing-commercial-grid">
                <article>
                  <span>01</span>
                  <h4>Cost & budget</h4>
                  <p>
                    Unit prices, overall purchasing costs and available budgets.
                  </p>
                </article>

                <article>
                  <span>02</span>
                  <h4>Order quantities</h4>
                  <p>
                    Minimum order quantities (MOQ) and purchasing priorities.
                  </p>
                </article>

                <article>
                  <span>03</span>
                  <h4>Quality & suitability</h4>
                  <p>
                    Material quality, product consistency and suitability for
                    the intended product range.
                  </p>
                </article>

                <article>
                  <span>04</span>
                  <h4>Supplier capabilities</h4>
                  <p>
                    Supplier capacity, product availability and manufacturing
                    possibilities.
                  </p>
                </article>

                <article>
                  <span>05</span>
                  <h4>Delivery & logistics</h4>
                  <p>Shipping, lead times and delivery considerations.</p>
                </article>

                <article>
                  <span>06</span>
                  <h4>Market potential</h4>
                  <p>
                    Potential retail value and suitability within the overall
                    product range.
                  </p>
                </article>
              </div>
            </div>
          </div>

          <div className="sourcing-commercial-conclusion">
            <span>THE OBJECTIVE</span>
            <p>
              Identifying products that offer the right balance between quality,
              cost, availability and commercial potential.
            </p>
          </div>
        </div>
      </section>

      {/* <section className="sourcing-section">
        <div className="sourcing-section-heading">
          <p className="sourcing-eyebrow">03 · THE SOURCING PROCESS</p>
          <h2>From first contact to incoming goods.</h2>
          <p>
            Reliable purchasing depends on clear communication, accurate order
            information and consistent follow-up. I consider delivery schedules,
            quantities, agreed specifications and product quality important
            throughout the process. When discrepancies arise, early
            communication and practical problem-solving are essential to finding
            the right solution.
          </p>
        </div>

        <div className="sourcing-process">
          {sourcingSteps.map((step) => (
            <article className="sourcing-process-step" key={step.number}>
              <span className="sourcing-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        <div className="sourcing-showroom">
          <figure>
            <img
              src={hongKongShowroom}
              alt="Product displays at a Hong Kong business partner's showroom"
            />
            <figcaption>Hong Kong · Business partner's showroom</figcaption>
          </figure>

          <div>
            <p className="sourcing-eyebrow">COMMERCIAL PERSPECTIVE</p>
            <h3>Product opportunities meet business realities.</h3>
            <p>
              ## Product opportunities meet business realities.

Product sourcing requires balancing creative possibilities with commercial considerations.

I have participated in product selection and sourcing recommendations, both independently and in collaboration with the business owner, depending on the product category.

Purchasing decisions involved evaluating:

- Unit prices and overall purchasing costs
- Minimum order quantities (MOQ)
- Available budgets and purchasing priorities
- Material quality and product consistency
- Supplier capabilities and product availability
- Shipping, lead times and delivery considerations
- Potential retail value and product range suitability

The objective was to identify products that offered the right balance between quality, cost, availability and commercial potential.
            </p>
          </div>
        </div>
      </section> */}

      {/* SELECTED SOURCING CASES */}
      <section className="sourcing-section sourcing-cases">
        <div className="sourcing-section-heading">
          <p className="sourcing-eyebrow">SELECTED SOURCING CASES</p>

          <h2>Different sourcing situations. Different decisions.</h2>

          <p>
            My sourcing experience involved a variety of purchasing situations,
            from planned seasonal buying and supplier comparisons to evaluating
            existing factory inventory. These examples illustrate how I
            approached product selection, commercial decisions and purchasing
            opportunities in different international markets.
          </p>
        </div>

        <div className="sourcing-case-grid">
          <article className="sourcing-case-card">
            <figure className="sourcing-case-image">
              <img src={yiwuMarket} alt="Yiwu wholesale market in China" />
              <figcaption>Yiwu, China · International Trade City</figcaption>
            </figure>

            <div className="sourcing-case-content">
              <span className="sourcing-case-number">CASE STUDY 01</span>

              <h3>Yiwu – Seasonal Sourcing & Buying</h3>

              <p>
                Three-day sourcing visits combining international trend
                awareness, supplier evaluation, price negotiation and seasonal
                assortment planning.
              </p>

              <div className="sourcing-case-tags">
                <span>Market research</span>
                <span>Supplier negotiation</span>
                <span>Budget management</span>
              </div>

              <Link
                to="/sourcing/yiwu-seasonal-sourcing"
                className="sourcing-case-link"
              >
                Explore case study <span>→</span>
              </Link>
            </div>
          </article>

          <article className="sourcing-case-card">
            <figure className="sourcing-case-image">
              <img
                src={beads}
                alt="Materials selected from a factory's remaining stock in China"
              />
              <figcaption>China · Factory stock selection</figcaption>
            </figure>

            <div className="sourcing-case-content">
              <span className="sourcing-case-number">CASE STUDY 02</span>

              <h3>Factory Stock Selection</h3>

              <p>
                Reviewing existing factory inventory, identifying suitable
                products and evaluating purchasing opportunities within an
                available budget.
              </p>

              <div className="sourcing-case-tags">
                <span>Inventory assessment</span>
                <span>Material selection</span>
                <span>Price negotiation</span>
              </div>

              <Link
                to="/sourcing/factory-stock-selection"
                className="sourcing-case-link"
              >
                Explore case study <span>→</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* PRODUCTION */}
      <section className="sourcing-production">
        <div className="sourcing-section-heading">
          <p className="sourcing-eyebrow">04 · PROTOTYPING & PRODUCTION</p>
          <h2>From product idea to production preparation.</h2>
          <p>
            My experience includes hands-on prototyping and preparation in
            Hungary, as well as international manufacturing collaboration in
            China.
          </p>
        </div>

        <div className="sourcing-production-grid">
          <article className="sourcing-production-card">
            <p className="sourcing-eyebrow">HUNGARY</p>
            <h3>Prototype development & preparation</h3>
            <ul>
              <li>Created product prototypes and early DIY kits.</li>
              <li>Developed bead-animal kits and other beading sets.</li>
              <li>
                Prepared product specifications and production documentation.
              </li>
              <li>
                Evaluated initial production samples and communicated required
                changes.
              </li>
              <li>
                Prepared bulk materials and components for smaller retail packs.
              </li>
            </ul>
            <p className="sourcing-role-note">
              Long-term serial production was managed by a dedicated colleague.
              My main role focused on prototyping, documentation and initial
              production quality feedback.
            </p>
          </article>

          <article className="sourcing-production-card sourcing-production-highlight">
            <p className="sourcing-eyebrow">QINGDAO, CHINA</p>
            <h3>International manufacturing collaboration</h3>
            <ul>
              <li>
                Fun Fashion Factory DIY kits were manufactured at a Korean-owned
                facility in Qingdao.
              </li>
              <li>
                Contributed to product concepts, kit composition and sample
                evaluation.
              </li>
              <li>
                Followed up on production with support from our Hong Kong
                business partner.
              </li>
              <li>
                Visited the manufacturing partner and sourced products at
                International Jewelry City.
              </li>
            </ul>
            <p className="sourcing-role-note">
              The collaboration combined my product development work with local
              support from our Hong Kong business partner.
            </p>
          </article>
        </div>
      </section>

      {/* CLOSING */}
      <section className="sourcing-closing">
        <p className="sourcing-eyebrow">FROM SOURCING TO PRODUCT DEVELOPMENT</p>
        <h2>
          Materials, ideas and production — understood as one connected process.
        </h2>
        <p>
          International sourcing has been an important part of my wider product
          development experience: understanding materials, recognising
          opportunities, selecting suppliers and preparing products for
          production and market.
        </p>

        <Link to="/physical-products" className="sourcing-link">
          Explore physical product projects <span>→</span>
        </Link>
      </section>
    </main>
  );
}
