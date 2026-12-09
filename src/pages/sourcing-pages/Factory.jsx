
import { Link } from "react-router-dom";
import "../../styles/sourcing.css";
import "../../styles/sourcing-case-pages.css";
import beads from "../../images/factory-stock-selection.jpg";

export default function FactoryStockSelectionPage() {
  return (
    <main className="sourcing-page sourcing-case-detail">

      <Link to="/international-sourcing" className="sourcing-back-link">
        ← Back to International Sourcing
      </Link>

      <section className="sourcing-case-hero">
        <div className="sourcing-case-hero-copy">
          <p className="sourcing-eyebrow">
            SELECTED SOURCING CASE · 02
          </p>

          <h1>
            Factory
            <span> Stock Selection</span>
          </h1>

          <h2>
            Evaluating available inventory and identifying
            sourcing opportunities.
          </h2>

          <p>
            An on-site purchasing opportunity focused on
            reviewing a factory's remaining inventory,
            evaluating suitable products and selecting
            items within an available budget.
          </p>

          <div className="sourcing-tags">
            <span>Inventory assessment</span>
            <span>Product selection</span>
            <span>Price enquiries</span>
            <span>Budget-conscious buying</span>
          </div>
        </div>

        <div className="sourcing-case-image-placeholder">
          <span>FACTORY STOCK SELECTION</span>
          {/* <p>
            Add your own photograph of the selected
            factory stock here.
          </p> */}
          <figure className="sourcing-case-main-image">
                    <img
                      src={beads}
                      alt="Wholesale market in Yiwu, China"
                    />
                    <figcaption>
                      Yiwu, China · International Trade City
                    </figcaption>
                  </figure>
        </div>
      </section>

      <section className="sourcing-case-overview">
        <div>
          <span>LOCATION</span>
          <strong>China</strong>
        </div>
        <div>
          <span>FOCUS</span>
          <strong>Remaining factory inventory</strong>
        </div>
        <div>
          <span>APPROACH</span>
          <strong>Opportunity-based selection</strong>
        </div>
        <div>
          <span>MY ROLE</span>
          <strong>Product evaluation & purchasing</strong>
        </div>
      </section>

      <section className="sourcing-case-section">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">01 · THE OPPORTUNITY</p>
          <h2>A different kind of sourcing situation.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            During a factory visit in China, I had the
            opportunity to review products and materials
            from the factory's remaining stock.
          </p>
          <p>
            Unlike a planned sourcing visit with a predefined
            purchasing list, this selection was based on
            what was actually available at the factory.
          </p>
          <p>
            The task was to identify suitable items among
            the available products and assess which ones
            were worth purchasing.
          </p>
        </div>
      </section>

      <section className="sourcing-case-section sourcing-case-soft">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">02 · PRODUCT EVALUATION</p>
          <h2>Finding suitable products in existing inventory.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            I reviewed the available selection and considered
            which products and materials could fit our
            assortment.
          </p>
          <p>
            The evaluation included the visible condition,
            finish, product characteristics and potential
            suitability for our intended use.
          </p>
          <p>
            Since there was no predefined shopping list,
            the selection required an open and flexible
            approach: recognising useful opportunities
            within the inventory that was available.
          </p>
        </div>
      </section>

      <section className="sourcing-case-section">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">03 · PRICE & NEGOTIATION</p>
          <h2>Clarifying prices before making a selection.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            Some products already had prices available.
            For other items, I asked the factory manager
            to provide a price.
          </p>
          <p>
            Where appropriate, I also discussed and
            negotiated prices before deciding which
            products to include.
          </p>
          <p>
            This made it possible to evaluate the available
            products not only by their appearance and
            suitability, but also by their purchasing cost.
          </p>
        </div>
      </section>

      <section className="sourcing-case-section sourcing-case-soft">
        <div className="sourcing-case-section-heading">
          <p className="sourcing-eyebrow">04 · PURCHASING DECISIONS</p>
          <h2>Selecting within the available budget.</h2>
        </div>

        <div className="sourcing-case-text">
          <p>
            After reviewing the available products and
            clarifying prices, I selected a range of items
            that were suitable for purchasing within
            the available budget.
          </p>
          <p>
            The purchase was based on existing factory
            stock rather than commissioning a new
            production run.
          </p>
          <p>
            This required evaluating the available
            opportunities and making practical choices
            based on product suitability and cost.
          </p>
        </div>
      </section>

      <section className="sourcing-case-outcome">
        <p className="sourcing-eyebrow">THE OUTCOME</p>
        <h2>
          A selected range of products purchased
          from existing factory inventory.
        </h2>
        <p>
          The visit resulted in a selection of suitable
          products from the factory's remaining stock,
          demonstrating a flexible approach to sourcing
          and on-site purchasing decisions.
        </p>
      </section>

      <section className="sourcing-case-skills">
        <p className="sourcing-eyebrow">KEY EXPERIENCE</p>
        <h2>Skills demonstrated</h2>

        <div className="sourcing-case-skill-grid">
          {[
            "On-site inventory assessment",
            "Opportunity-based sourcing",
            "Material selection",
            "Product evaluation",
            "Price enquiries",
            "Price negotiation",
            "Budget-conscious purchasing",
            "Independent decision-making",
          ].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="sourcing-case-navigation">
        <Link to="/sourcing/yiwu-seasonal-sourcing">
          ← Previous case: Yiwu Seasonal Sourcing
        </Link>
        <Link to="/international-sourcing">
          Back to International Sourcing
        </Link>
      </section>

    </main>
  );
}
