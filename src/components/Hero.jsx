import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div
      className="hero"
      style={{ backgroundImage: "url(/images/optimized/hero.webp)" }}
    >
      <div className="hero-overlay">
        <h1 className="hero-title animate__animated animate__fadeInUp">
          Välkommen till Fikabaren
        </h1>

        <p className="hero-text">
          Nybakat, nybryggt och alltid lika mysigt. Slå dig ner för en riktig
          svensk fika.
        </p>

        <Link to="/meny" className="btn btn-primary">
          Se menyn
        </Link>
      </div>
    </div>
  );
}
