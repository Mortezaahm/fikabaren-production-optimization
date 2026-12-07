import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <img
        className="hero-image"
        src="/images/optimized/hero.webp"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      <div className="hero-overlay">
        <h1 className="hero-title animate__animated animate__fadeInUp">
          Välkommen till Fikabaren
        </h1>
        <p className="hero-text">
          Nybakat, nybryggt och alltid lika mysigt. Slå dig ner för en riktig
          svensk fika.
        </p>
        <div className="btn btn-primary" onClick={() => navigate("/meny")}>
          Se menyn
        </div>
      </div>
    </div>
  );
}
