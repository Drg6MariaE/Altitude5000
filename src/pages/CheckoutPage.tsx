import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../cart/useCart";
import { Input } from "../components/ui/Input";
import {
  eurToRon,
  formatPriceRon,
  formatRon,
  FREE_SHIPPING_RON,
} from "../utils/currency";
import "../styles/CartPage.css";
import "../styles/CheckoutPage.css";
import "../styles/CartShellDark.css";

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { lines, subtotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");

  const subtotalRon = useMemo(() => eurToRon(subtotal), [subtotal]);

  const shippingCostRon = useMemo(() => {
    if (subtotalRon >= FREE_SHIPPING_RON) {
      return 0;
    }
    return shippingMethod === "express" ? eurToRon(14.9) : eurToRon(6.9);
  }, [shippingMethod, subtotalRon]);

  const taxRon = eurToRon(subtotal * 0.19);
  const totalRon = subtotalRon + shippingCostRon + taxRon;
  const shippingFree = subtotalRon >= FREE_SHIPPING_RON;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!lines.length) {
      return;
    }
    setSubmitted(true);
    clearCart();
  };

  if (!lines.length && !submitted) {
    return (
      <div className="cart-page">
        <div className="cart-page__empty-wrap">
          <div className="cart-empty-panel">
            <h1 className="cart-empty-panel__title">Your cart is empty</h1>
            <p className="cart-empty-panel__text">
              Add products from Shop, then return here to complete your order.
            </p>
            <button
              type="button"
              className="cart-pill-btn cart-pill-btn--dark"
              onClick={() => navigate("/shop")}
            >
              Go to Shop
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="cart-page">
        <div className="cart-page__empty-wrap">
          <div className="cart-empty-panel">
            <h1 className="cart-empty-panel__title">Order confirmed</h1>
            <p className="cart-empty-panel__text">
              Thank you for your purchase. Here is your confirmation — you can keep shopping whenever you are
              ready.
            </p>
            <button
              type="button"
              className="cart-pill-btn cart-pill-btn--dark"
              onClick={() => navigate("/shop")}
            >
              Continue shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        <form onSubmit={(e) => void handleSubmit(e)}>
          <section className="cart-main" aria-labelledby="checkout-heading">
            <div className="cart-main__left checkout-page__left">
              <header className="cart-main__head">
                <h1 id="checkout-heading" className="cart-main__title">
                  Checkout
                </h1>
                <div className="cart-main__head-rule" aria-hidden="true" />
              </header>

              <div className="checkout-page__form">
                <h2 className="checkout-page__section-title">Contact & shipping</h2>
                <div className="checkout-page__grid-2">
                  <Input
                    placeholder="Full name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <Input
                    type="email"
                    placeholder="Email address"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="checkout-page__grid-2">
                  <Input
                    placeholder="Phone number"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Input
                    placeholder="Country"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>
                <div className="checkout-page__grid-2">
                  <Input
                    placeholder="City"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                  <Input
                    placeholder="Postal code"
                    required
                    value={postal}
                    onChange={(e) => setPostal(e.target.value)}
                  />
                </div>
                <Input
                  placeholder="Address line 1"
                  required
                  value={address1}
                  onChange={(e) => setAddress1(e.target.value)}
                />
                <Input
                  placeholder="Address line 2 (optional)"
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                />

                <h2 className="checkout-page__section-title">Shipping method</h2>
                <label className="checkout-option">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "standard"}
                    onChange={() => setShippingMethod("standard")}
                  />
                  <span>
                    Standard (2–4 days) —{" "}
                    {shippingFree ? "Free" : `${eurToRon(6.9)} RON`}
                  </span>
                </label>
                <label className="checkout-option">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "express"}
                    onChange={() => setShippingMethod("express")}
                  />
                  <span>
                    Express (next day) —{" "}
                    {shippingFree ? "Free" : `${eurToRon(14.9)} RON`}
                  </span>
                </label>

                <h2 className="checkout-page__section-title">Payment</h2>
                <label className="checkout-option">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <span>Credit / debit card</span>
                </label>
                <label className="checkout-option">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cash"}
                    onChange={() => setPaymentMethod("cash")}
                  />
                  <span>Cash on delivery</span>
                </label>
                {paymentMethod === "card" ? (
                  <div className="checkout-page__grid-2 checkout-page__card-fields">
                    <Input placeholder="Cardholder name" required />
                    <Input placeholder="Card number" required />
                    <Input placeholder="Expiry (MM/YY)" required />
                    <Input placeholder="CVV" required />
                  </div>
                ) : null}
              </div>
            </div>

            <aside className="cart-summary" aria-labelledby="checkout-summary-heading">
              <h2 id="checkout-summary-heading" className="cart-summary__title">
                Order summary
              </h2>

              <dl className="cart-summary__lines checkout-page__line-items">
                {lines.map((line) => (
                  <div key={line.productId} className="cart-summary__row">
                    <dt>
                      {line.product.name}
                      {" × "}
                      {line.quantity}
                    </dt>
                    <dd>{formatPriceRon(line.lineTotal)}</dd>
                  </div>
                ))}
              </dl>

              <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />

              <dl className="cart-summary__lines">
                <div className="cart-summary__row">
                  <dt>Subtotal</dt>
                  <dd>{formatRon(subtotalRon)}</dd>
                </div>
                <div className="cart-summary__row">
                  <dt>Shipping</dt>
                  <dd>{formatRon(shippingCostRon)}</dd>
                </div>
                <div className="cart-summary__row">
                  <dt>Tax (19%)</dt>
                  <dd>{formatRon(taxRon)}</dd>
                </div>
              </dl>

              <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />

              <p className="cart-summary__total">
                <span>Total</span>
                <span>{formatRon(totalRon)}</span>
              </p>

              <button
                type="submit"
                className="cart-pill-btn cart-pill-btn--dark cart-summary__checkout"
              >
                Place order
              </button>

              <p className="cart-summary__foot">
                Secure checkout. You will receive an order confirmation by email.
              </p>
            </aside>
          </section>
        </form>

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
