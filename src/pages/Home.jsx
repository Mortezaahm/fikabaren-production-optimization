import { useMemo } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import ReviewList from "../components/ReviewList";
import Newsletter from "../components/Newsletter";
import products from "../data/products";

import reviewSummary from "../data/generated/reviews-home.json";
import { scoreProducts } from "../utils/recommendations";

export default function Home() {
  const favorites = useMemo(
    () => scoreProducts(products, reviewSummary.productStats).slice(0, 6),
    [],
  );

  return (
    <div>
      <Hero />

      <div className="section intro">
        <h3>Bakat med kärlek sedan 1998</h3>
        <p className="lead">
          Fikabaren är ett litet hantverksbageri mitt i stan. Vi bakar på
          riktigt smör, mal vår egen kardemumma och brygger kaffe från ett
          lokalt rosteri. Varmt välkommen in!
        </p>
      </div>

      <div className="section">
        <h3>Veckans favoriter</h3>
        <p className="muted">
          Utvalda av våra gäster baserat på {reviewSummary.totalReviews}{" "}
          recensioner.
        </p>
        <div className="grid">
          {favorites.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <Link to="/meny" className="read-more">
          Läs mer
        </Link>
      </div>

      <div className="section split">
        <img
          src="/images/optimized/about/interior.webp"
          className="split-img"
          alt="Interiören på Fikabaren med sittplatser och bord för gäster"
        />
        <div>
          <h3>Ett vardagsrum för hela kvarteret</h3>
          <p>
            Hos oss får du gärna sitta kvar. Med 40 sittplatser, gratis wifi och
            påtår på bryggkaffet har Fikabaren blivit ett andra vardagsrum för
            både studenter, barnfamiljer och pensionärer.
          </p>
          <Link to="/om-oss">Läs mer</Link>
        </div>
      </div>

      <div className="section">
        <h3>Från vårt Instagram</h3>
        <div className="gallery">
          {products.slice(0, 8).map((p) => (
            <img
              key={p.id}
              src={p.image}
              alt={`${p.name} från Fikabaren`}
              width="800"
              height="600"
            />
          ))}
        </div>
      </div>

      <div className="section">
        <h3>Det här säger våra gäster</h3>
        <ReviewList reviews={reviewSummary.latestReviews} />
      </div>

      <div className="section">
        <Newsletter />
      </div>
    </div>
  );
}
