import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (email.trim()) {
      setDone(true);
    }
  }

  return (
    <div className="newsletter">
      <h3>Få veckans bakverk i inkorgen</h3>

      {done ? (
        <p role="status" aria-live="polite">
          Tack! Vi hör av oss snart.
        </p>
      ) : (
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="visually-hidden">
            Din e-postadress
          </label>

          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="namn@exempel.se"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary">
            Prenumerera
          </button>
        </form>
      )}
    </div>
  );
}
