import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Icon from "./Icon";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="Fikabaren – till startsidan">
          <img
            src="/images/optimized/logo.webp"
            alt="Fikabaren"
            width="320"
            height="96"
            loading="eager"
            decoding="async"
          />
        </Link>

        <nav
          id="primary-navigation"
          className={`nav ${open ? "nav-open" : ""}`}
          aria-label="Huvudmeny"
        >
          <NavLink to="/" end onClick={() => setOpen(false)}>
            Hem
          </NavLink>
          <NavLink to="/meny" onClick={() => setOpen(false)}>
            Meny
          </NavLink>
          <NavLink to="/om-oss" onClick={() => setOpen(false)}>
            Om oss
          </NavLink>
          <NavLink to="/kontakt" onClick={() => setOpen(false)}>
            Kontakt
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link
            to="/varukorg"
            className="cart-link"
            aria-label={count > 0 ? `Varukorg, ${count} produkter` : "Varukorg"}
          >
            <Icon name="ShoppingBag" size={22} />
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Stäng meny" : "Öppna meny"}
            aria-expanded={open}
            aria-controls="primary-navigation"
          >
            <Icon name={open ? "X" : "Menu"} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
