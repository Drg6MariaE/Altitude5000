import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../components/ui/Input";
import "../styles/CartPage.css";
import "../styles/ContactPage.css";
import "../styles/CartShellDark.css";

export const ContactPage = () => {
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        {sent ? (
          <section className="cart-main" aria-labelledby="contact-thanks-heading">
            <div className="cart-main__left checkout-page__left contact-page__wide">
              <header className="cart-main__head">
                <h1 id="contact-thanks-heading" className="cart-main__title">
                  Message sent
                </h1>
                <div className="cart-main__head-rule" aria-hidden="true" />
              </header>
              <p className="contact-page__thanks">
                Thank you for reaching out. We typically reply within one business day.
              </p>
              <button
                type="button"
                className="cart-pill-btn cart-pill-btn--dark contact-page__thanks-btn"
                onClick={() => navigate("/shop")}
              >
                Back to Shop
              </button>
            </div>
            <aside className="cart-summary" aria-labelledby="contact-aside-thanks">
              <h2 id="contact-aside-thanks" className="cart-summary__title">
                Next steps
              </h2>
              <dl className="cart-summary__lines">
                <div className="cart-summary__row">
                  <dt>Check inbox</dt>
                  <dd>Spam folder too</dd>
                </div>
              </dl>
              <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />
              <p className="cart-summary__hint">While you wait, explore new arrivals.</p>
              <button
                type="button"
                className="cart-pill-btn cart-pill-btn--dark cart-summary__checkout"
                onClick={() => navigate("/shop")}
              >
                Shop
              </button>
              <p className="cart-summary__foot">We read every message and reply as soon as we can.</p>
            </aside>
          </section>
        ) : (
          <form onSubmit={handleSubmit}>
            <section className="cart-main" aria-labelledby="contact-heading">
              <div className="cart-main__left checkout-page__left">
                <header className="cart-main__head">
                  <h1 id="contact-heading" className="cart-main__title">
                    Contact
                  </h1>
                  <div className="cart-main__head-rule" aria-hidden="true" />
                </header>

                <div className="contact-page__form">
                  <p className="contact-page__intro">
                    Reach out for orders, wholesale, or collaborations — we read every message.
                  </p>

                  <h2 className="checkout-page__section-title contact-page__form-title">
                    Send a message
                  </h2>
                  <div className="checkout-page__grid-2">
                    <Input name="name" placeholder="Your name" autoComplete="name" required />
                    <Input
                      name="email"
                      type="email"
                      placeholder="Your email"
                      autoComplete="email"
                      required
                    />
                  </div>
                  <Input name="subject" placeholder="Subject" required />
                  <label className="contact-page__field-label" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="input contact-page__textarea"
                    rows={6}
                    placeholder="How can we help?"
                    required
                  />

                  <button type="submit" className="cart-pill-btn cart-pill-btn--dark contact-page__submit">
                    Send message
                  </button>
                </div>

                <div className="cart-subscribe-upsell">
                  <p className="cart-subscribe-upsell__title">Visit us in store?</p>
                  <p className="cart-subscribe-upsell__sub">
                    Studio visits by appointment — mention it in your message.
                  </p>
                </div>
              </div>

              <aside className="cart-summary" aria-labelledby="contact-sidebar-heading">
                <h2 id="contact-sidebar-heading" className="cart-summary__title">
                  Get in touch
                </h2>

                <dl className="cart-summary__lines">
                  <div className="cart-summary__row">
                    <dt>Email</dt>
                    <dd>hello@altitude5000.ro</dd>
                  </div>
                  <div className="cart-summary__row">
                    <dt>Hours</dt>
                    <dd>Mon–Fri, 9–18</dd>
                  </div>
                  <div className="cart-summary__row">
                    <dt>Response</dt>
                    <dd>Within 24–48h</dd>
                  </div>
                </dl>

                <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />

                <p className="cart-summary__hint contact-page__hint">
                  For order updates, include your order number if you have one.
                </p>

                <div className="contact-page__summary-btns">
                  <button
                    type="button"
                    className="cart-pill-btn cart-pill-btn--dark cart-summary__checkout"
                    onClick={() => navigate("/shop")}
                  >
                    Shop
                  </button>
                  <button
                    type="button"
                    className="cart-pill-btn contact-page__summary-secondary"
                    onClick={() => navigate("/subscriptions")}
                  >
                    Subscriptions
                  </button>
                  <button
                    type="button"
                    className="cart-pill-btn contact-page__summary-secondary"
                    onClick={() => navigate("/account")}
                  >
                    Account
                  </button>
                </div>

                <p className="cart-summary__foot">Romania · Roasted weekly · Ships EU-wide</p>
              </aside>
            </section>
          </form>
        )}

        <p className="cart-trust">
          <span>Secure card payment</span>
          <span className="cart-trust__sep" aria-hidden="true">
            {" "}
          </span>
          <span>Invoice available</span>
          <span className="cart-trust__sep" aria-hidden="true">
            {" "}
          </span>
          <span>Return 14 days</span>
        </p>
      </div>
    </div>
  );
};
