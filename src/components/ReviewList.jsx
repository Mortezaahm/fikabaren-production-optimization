import { fromNow } from "../utils/format";
import Icon from "./Icon";

export default function ReviewList({ reviews }) {
  return (
    <section className="reviews" aria-label="Kundrecensioner">
      {reviews.map((r) => (
        <article key={r.id} className="review">
          <div
            className="stars"
            style={{ color: "#f2c94c" }}
            role="img"
            aria-label={`${r.rating} av 5 stjärnor`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={16}
                fill={i < r.rating ? "currentColor" : "none"}
              />
            ))}
          </div>

          <p className="review-text">”{r.text}”</p>

          <div className="review-meta">
            {r.author} · {fromNow(r.date)}
          </div>
        </article>
      ))}
    </section>
  );
}
