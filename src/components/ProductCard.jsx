import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import Icon from "./Icon";

export default function ProductCard({ product }) {
  const { add } = useCart();

  return (
    <article className="card">
      <Link to={`/meny/${product.id}`}>
        <img
          src={product.image}
          className="card-img"
          alt={product.name}
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
        />
      </Link>

      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>

        <p className="card-desc">{product.description}</p>

        <div className="card-footer">
          <span className="price">{formatPrice(product.price)}</span>

          <button
            type="button"
            className="btn btn-icon"
            onClick={() => add(product.id)}
            aria-label={`Lägg till ${product.name} i varukorgen`}
          >
            <Icon name="Plus" size={18} />
          </button>
        </div>

        <Link
          to={`/meny/${product.id}`}
          className="read-more"
          aria-label={`Läs mer om ${product.name}`}
        >
          Läs mer
        </Link>
      </div>
    </article>
  );
}
