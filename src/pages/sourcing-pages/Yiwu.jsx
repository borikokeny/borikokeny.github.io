
import { Link } from "react-router-dom";
import yiwuMarket from "../../images/yiwu-market.webp";
import "../../styles/sourcing.css";
import "../../styles/sourcing-case-pages.css";

export default function YiwuSourcingPage() {
  return (
    <main className="sourcing-page sourcing-case-detail">

      <Link to="/international-sourcing" className="sourcing-back-link">
        ← Back to International Sourcing
      </Link>

      <section className="sourcing-case-hero">
        <div className="sourcing-case-hero-copy">
          <p className="sourcing-eyebrow">
            SELECTED SOURCING CASE · 01
          </p>

          <h1>
            Yiwu Market
            <span> – Seasonal Sourcing & Buying</span>
          </h1>

          <h2>
            Three days. One market. Multiple buying decisions.
          </h2>

          <p>
            Quarterly sourcing visits to Yiwu, China, focused on
            replenishing established jewellery components and
            discovering new products for seasonal collections.
          </p>

          <div className="sourcing-tags">
            <span>Market research</span>
            <span>Product selection</span>
            <span>Supplier negotiation</span>
            <span>Budget management</span>
          </div>
        </div>

        <figure className="sourcing-case-main-image">
          <img
            src={yiwuMarket}
            alt="Wholesale market in Yiwu, China"
          />
          <figcaption>
            Yiwu, China · International Trade City
          </figcaption>
        </figure>
      </section>

      <section className="sourcing-case-overview">
        <div>
          <span>LOCATION</span>
          <strong>Yiwu, China</strong>
        </div>
        <div>
          <span>FOCUS</span>
          <strong>Beads & jewellery components</strong>
        </div>
        <div>
          <span>VISIT FORMAT</span>
          <strong>Three-day sourcing visits</strong>
        </div>
        <div>
          <span>MY ROLE</span>
          <strong>Research, selection & purchasing</strong>
        </div>
      </section>

      <section className="sourcing-case-section">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">01 · THE ASSIGNMENT</p>
          <h2>Preparing for a focused sourcing visit.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            I visited Yiwu on a quarterly basis to source beads
            and jewellery components for retail and wholesale.
            Each visit typically lasted three days.
          </p>
          <p>
            Before travelling, I prepared samples, purchasing
            lists and updated international price lists.
            The objective was to replenish established products
            while identifying new items suitable for upcoming
            seasonal collections.
          </p>
          <p>
            Having a clear purchasing plan helped me use the
            limited time in the market efficiently while still
            leaving room for new product discoveries.
          </p>
        </div>
      </section>

      <section className="sourcing-case-section sourcing-case-soft">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">02 · MARKET RESEARCH</p>
          <h2>Recognising opportunities beyond the shopping list.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            Market research was part of my responsibility at
            the company. I combined information from
            international trends, trade fairs, industry
            publications and previous sales performance
            with direct observation in the Yiwu market.
          </p>
          <p>
            I looked for promising colours, shapes, materials
            and product variations that could complement
            existing ranges or introduce something new.
          </p>
          <p>
            The aim was not simply to buy what was available,
            but to identify products with potential for our
            customers and the upcoming season.
          </p>
        </div>
      </section>

      <section className="sourcing-case-section">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">03 · SUPPLIER EVALUATION</p>
          <h2>Comparing products, prices and supplier offers.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            I compared products and prices across suppliers,
            discussed quantities and negotiated where possible.
            The international price lists provided a useful
            starting point for evaluating offers.
          </p>
          <p>
            Price differences between suppliers were sometimes
            relatively small. In those situations, a supplier
            offering a broader selection could be a better
            purchasing option, even at a slightly higher price.
          </p>
          <p>
            When the price difference was more significant,
            I generally favoured the more competitive offer,
            provided the product was suitable.
          </p>
          <p>
            I also used a predefined retail price multiplier
            to make quick preliminary commercial assessments
            while visiting suppliers.
          </p>
        </div>
      </section>

      <section className="sourcing-case-section sourcing-case-soft">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">04 · ASSORTMENT & BUDGET</p>
          <h2>Balancing proven products with new discoveries.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            Established, well-selling products were normally
            prioritised first. I then used the remaining
            purchasing budget to explore new products and
            seasonal opportunities.
          </p>
          <p>
            The purchasing plan remained flexible. If I found
            a promising new product, I could adjust quantities
            of existing items to make room for it.
          </p>
          <p>
            I tracked purchasing expenses in Excel on a small
            mobile phone during the visits. This helped me
            monitor the available budget and make informed
            decisions as the selection developed.
          </p>
          <p>
            Final retail price calculations were completed
            together back home, once shipping and customs
            costs were known.
          </p>
        </div>
      </section>

      <section className="sourcing-case-section">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">05 · ORDER & LOGISTICS</p>
          <h2>Keeping purchasing information organised.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            I kept supplier invoices for later cost calculations
            and recorded supplier stand numbers for our
            logistics partner.
          </p>
          <p>
            Depending on the supplier, goods were either
            delivered directly to the logistics partner or
            collected from the supplier's stand.
          </p>
          <p>
            Some suppliers could arrange delivery within short
            deadlines. At the time, online reordering from
            Yiwu suppliers was generally not a practical
            alternative, which made on-site product selection
            and purchasing quantities particularly important.
          </p>
        </div>
      </section>

      <section className="sourcing-case-outcome">
        <p className="sourcing-eyebrow">THE OUTCOME</p>
        <h2>
          Structured seasonal purchasing supported by
          informed, flexible decisions.
        </h2>
        <p>
          The three-day sourcing visits supported quarterly
          replenishment, new product discovery and the
          development of the company's jewellery component
          assortment.
        </p>
      </section>

      <section className="sourcing-case-skills">
        <p className="sourcing-eyebrow">KEY EXPERIENCE</p>
        <h2>Skills demonstrated</h2>

        <div className="sourcing-case-skill-grid">
          {[
            "International market research",
            "Trend awareness",
            "Seasonal assortment planning",
            "Independent product selection",
            "Supplier evaluation",
            "Price negotiation",
            "Commercial price assessment",
            "Purchasing budget monitoring",
            "Order documentation",
            "Logistics coordination",
          ].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="sourcing-case-navigation">
        <Link to="/sourcing/factory-stock-selection">
          Next case: Factory Stock Selection →
        </Link>
        <Link to="/international-sourcing">
          Back to International Sourcing
        </Link>
      </section>

    </main>
  );
}
