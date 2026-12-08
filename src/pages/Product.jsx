import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { filter, find, sampleSize } from "lodash-es";
import products, { categories } from "../data/products";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import { loadProductReviews } from "../utils/reviewData";
import ReviewList from "../components/ReviewList";
import ProductCard from "../components/ProductCard";
import Icon from "../components/Icon";

export default function Product() {
  const { id } = useParams();
  const { add } = useCart();

  const product = find(products, { id });

  const [reviewData, setReviewData] = useState(null);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewError, setReviewError] = useState(false);

  useEffect(() => {
    if (!product) {
      return;
    }

    const controller = new AbortController();
    let cancelled = false;

    setReviewData(null);
    setReviewsLoading(true);
    setReviewError(false);

    loadProductReviews(id, controller.signal)
      .then((data) => {
        if (!cancelled) {
          setReviewData(data);
        }
      })
      .catch((error) => {
        if (!cancelled && error.name !== "AbortError") {
          console.error("Could not load product reviews:", error);
          setReviewError(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setReviewsLoading(false);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [id, product]);

  if (!product) {
    return (
      <div className="page">
        <h1 className="page-title">Produkten hittades inte</h1>
        <Link to="/meny">Tillbaka till menyn</Link>
      </div>
    );
  }

  const related = sampleSize(
    filter(
      products,
      (item) => item.category === product.category && item.id !== id,
    ),
    3,
  );

  const reviewCount = reviewData?.count ?? 0;
  const averageRating = reviewData?.averageRating ?? 0;

  return (
    <div className="page">
      <Link to="/meny" className="back">
        <Icon name="ArrowLeft" size={16} /> Tillbaka
      </Link>
      <div className="product">
        <img
          src={product.image}
          className="product-img"
          alt={product.name}
          width="800"
          height="600"
          loading="eager"
          decoding="async"
        />
        <div className="product-info">
          <h1 className="page-title">{product.name}</h1>
          <div className="muted">
            {categories[product.category]} ·{" "}
            {reviewsLoading
              ? "Laddar omdömen..."
              : reviewError
                ? "Omdömen kunde inte laddas"
                : `★ ${averageRating} (${reviewCount} omdömen)`}
          </div>
          <p className="product-desc">{product.description}</p>
          <div className="price big">{formatPrice(product.price)}</div>
          {product.allergens.length > 0 && (
            <p className="allergens">
              Innehåller: {product.allergens.join(", ")}
            </p>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => add(product.id)}
          >
            <Icon name="ShoppingBag" size={18} />
            Lägg i varukorgen
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2>Du kanske också gillar</h2>
          <div className="grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <h2>Omdömen</h2>

        {reviewsLoading && (
          <p className="muted" role="status">
            Laddar omdömen...
          </p>
        )}

        {reviewError && (
          <p className="muted" role="alert">
            Kunde inte ladda omdömen. Försök igen senare.
          </p>
        )}

        {!reviewsLoading && !reviewError && (
          <ReviewList reviews={reviewData?.reviews ?? []} />
        )}
      </section>
    </div>
  );
}
