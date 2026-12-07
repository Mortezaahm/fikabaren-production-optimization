import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "bestallning",
    message: "",
  });

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="page">
      <h1 className="page-title">Kontakta oss</h1>

      <div className="contact">
        <section>
          <p>
            Vill du beställa tårta, boka lokalen eller bara säga hej? Fyll i
            formuläret så svarar vi inom ett dygn.
          </p>

          {sent ? (
            <div className="success" role="status" aria-live="polite">
              Tack för ditt meddelande, {form.name}! Vi återkommer snart.
            </div>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="contact-name">
                Namn
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Namn"
                autoComplete="name"
                required
                value={form.name}
                onChange={update("name")}
              />

              <label className="sr-only" htmlFor="contact-email">
                E-post
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="E-post"
                autoComplete="email"
                required
                value={form.email}
                onChange={update("email")}
              />

              <label className="sr-only" htmlFor="contact-subject">
                Ämne
              </label>
              <select
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={update("subject")}
              >
                <option value="bestallning">Tårtbeställning</option>
                <option value="bokning">Boka lokalen</option>
                <option value="ovrigt">Övrigt</option>
              </select>

              <label className="sr-only" htmlFor="contact-message">
                Meddelande
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Meddelande"
                rows={6}
                required
                value={form.message}
                onChange={update("message")}
              />

              <button type="submit" className="btn btn-primary">
                Skicka
              </button>
            </form>
          )}
        </section>

        <aside>
          <p>
            <b>Adress:</b> Kanelgatan 12, 123 45 Bullerby
          </p>
          <p>
            <b>Telefon:</b> 012-345 67 89
          </p>
          <p>
            <b>E-post:</b> hej@fikabaren.se
          </p>

          <iframe
            className="map"
            src="https://www.google.com/maps?q=Stortorget%20Stockholm&output=embed"
            title="Karta som visar Fikabarens område"
            loading="lazy"
          />
        </aside>
      </div>
    </div>
  );
}
