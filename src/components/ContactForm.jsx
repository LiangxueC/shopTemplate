import { useState } from 'react';
import { useShop } from '../context/ShopContext';

export default function ContactForm() {
  const shop = useShop();
  const [status, setStatus] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (shop.demoMode) {
      setStatus('demo');
      return;
    }
    // Once live: wire this up to a real submit action (e.g. Supabase insert or an email service)
    setStatus('sent');
  }

  return (
    <section className="contact-form">
      <h2 className="section-title">Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <div className="contact-form__row">
          <label>
            Name
            <input type="text" required disabled={shop.demoMode} />
          </label>
          <label>
            Phone or Email
            <input type="text" required disabled={shop.demoMode} />
          </label>
        </div>
        <label>
          Message
          <textarea rows={4} disabled={shop.demoMode} />
        </label>
        <button type="submit" className="btn btn--primary">Send</button>
      </form>

      {status === 'demo' && (
        <p className="contact-form__note">
          This is a demo preview — the form isn't active yet. Once the site goes live, this will send straight to the shop's inbox.
        </p>
      )}
      {status === 'sent' && <p className="contact-form__note">Got it — we'll be in touch soon.</p>}

      <div className="contact-form__direct">
        <a href={`tel:${shop.contact.phone}`}>{shop.contact.phone}</a>
        <a href={`mailto:${shop.contact.email}`}>{shop.contact.email}</a>
      </div>
    </section>
  );
}
