import { useId, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../cart/useCart";
import { products } from "../data/mockStore";
import type { CartLine } from "../cart/CartStore";
import type { Product, ProductCategory } from "../types/store";
import "../styles/CartPage.css";
import "../styles/CartShellDark.css";
import { eurToRon, FREE_SHIPPING_RON } from "../utils/currency";

const SHIPPING_FLAT_RON = 20;

const GRIND_OPTIONS = [
  { value: "whole", label: "Whole bean" },
  { value: "espresso", label: "Espresso" },
  { value: "filter", label: "Filter" },
  { value: "moka", label: "Moka pot" },
  { value: "french", label: "French press" },
  { value: "cold", label: "Cold brew" }
] as const;

const WEIGHT_OPTIONS = [
  { value: "250", label: "250 g" },
  { value: "500", label: "500 g" },
  { value: "1000", label: "1 kg" },
  { value: "pack3", label: "3×250 g" }
] as const;

type GrindValue = (typeof GRIND_OPTIONS)[number]["value"];
type WeightValue = (typeof WEIGHT_OPTIONS)[number]["value"];

function defaultWeightKey(product: Product): WeightValue {
  const n = product.name.toLowerCase();
  if (n.includes("3×") || n.includes("3x")) {
    return "pack3";
  }
  if (n.includes("500") || n.includes("500g")) {
    return "500";
  }
  if (n.includes("1kg") || n.includes("1 kg")) {
    return "1000";
  }
  return "250";
}

function defaultGrindKey(): GrindValue {
  return "filter";
}

function grindLabel(value: GrindValue): string {
  return GRIND_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function weightLabel(value: WeightValue): string {
  return WEIGHT_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function lineMeta(weight: WeightValue, grind: GrindValue): string {
  return `${weightLabel(weight)}, ${grindLabel(grind)}`;
}

const COFFEE_CATEGORIES: readonly ProductCategory[] = [
  "Single Origin",
  "Blend",
  "Decaf",
  "Capsules"
];

function isCoffeeProduct(product: Product): boolean {
  return COFFEE_CATEGORIES.includes(product.category);
}

function nonCoffeeLineMeta(product: Product): string {
  const desc = product.description?.trim();
  if (desc && desc !== "Description coming soon.") {
    return desc.length > 72 ? `${desc.slice(0, 69)}…` : desc;
  }
  return product.category;
}

const CROSS_SELL_IDS = ["p-024", "p-025", "p-026"] as const;

function CartLineRow({
  line,
  onUpdateQuantity,
  onRemove
}: {
  line: CartLine;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
}) {
  const { product, quantity, productId } = line;
  const lineRon = eurToRon(product.price * quantity);
  const grindId = useId();
  const weightId = useId();
  const [grind, setGrind] = useState<GrindValue>(() => defaultGrindKey());
  const [weight, setWeight] = useState<WeightValue>(() => defaultWeightKey(product));
  const isCoffee = isCoffeeProduct(product);

  return (
    <article className="cart-line">
      <div className="cart-line__image-wrap">
        <img src={product.image} alt={product.name} className="cart-line__image" />
      </div>
      <div className="cart-line__body">
        <div className="cart-line__top">
          <div className="cart-line__text">
            <h3 className="cart-line__title">{product.name}</h3>
            <p className="cart-line__meta">
              {isCoffee ? lineMeta(weight, grind) : nonCoffeeLineMeta(product)}
            </p>
            {isCoffee ? (
              <p className="cart-line__note">Roast date on every bag.</p>
            ) : null}
          </div>
          <div className="cart-line__price-block">
            <p className="cart-line__price">{lineRon} RON</p>
            <button
              type="button"
              className="cart-line__remove"
              onClick={() => onRemove(productId)}
            >
              Remove
            </button>
          </div>
        </div>
        <div className="cart-line__rule" aria-hidden="true" />
        <div className="cart-line__controls">
          <div className="cart-line__qty" role="group" aria-label="Quantity">
            <button
              type="button"
              className="cart-line__qty-btn cart-line__qty-btn--minus"
              onClick={() => onUpdateQuantity(productId, quantity - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="cart-line__qty-value">{quantity}</span>
            <button
              type="button"
              className="cart-line__qty-btn cart-line__qty-btn--plus"
              onClick={() => onUpdateQuantity(productId, quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          {isCoffee ? (
            <div className="cart-line__options-bar">
              <label className="cart-line__sr-only" htmlFor={grindId}>
                Grind / brew style
              </label>
              <select
                id={grindId}
                className="cart-line__select cart-line__select--grind"
                value={grind}
                onChange={(e) => setGrind(e.target.value as GrindValue)}
                aria-label="Grind or brew style"
              >
                {GRIND_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <label className="cart-line__sr-only" htmlFor={weightId}>
                Bag size
              </label>
              <select
                id={weightId}
                className="cart-line__select cart-line__select--weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value as WeightValue)}
                aria-label="Bag size"
              >
                {WEIGHT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export const CartPage = () => {
  const navigate = useNavigate();
  const { lines, subtotal, updateQuantity, removeFromCart, addToCart } = useCart();
  const [frequency, setFrequency] = useState<"2w" | "monthly" | "6w">("2w");
  const [promoInput, setPromoInput] = useState("");
  const [discountRon, setDiscountRon] = useState(0);
  const [promoError, setPromoError] = useState(false);

  const subtotalRon = useMemo(() => eurToRon(subtotal), [subtotal]);

  const qualifiesFreeShipping = subtotalRon >= FREE_SHIPPING_RON;
  const shippingRon = qualifiesFreeShipping ? 0 : SHIPPING_FLAT_RON;
  const amountToFreeRon = Math.max(0, FREE_SHIPPING_RON - subtotalRon);
  const totalRon = Math.max(0, subtotalRon + shippingRon - discountRon);

  const applyPromo = () => {
    const code = promoInput.trim().toLowerCase();
    setPromoError(false);
    if (!code) {
      return;
    }
    if (code === "peak" || code === "altitude10") {
      setDiscountRon(Math.min(30, Math.round(subtotalRon * 0.1)));
      return;
    }
    setDiscountRon(0);
    setPromoError(true);
  };

  const crossSell = useMemo(() => {
    return CROSS_SELL_IDS.map((id) => products.find((p) => p.id === id)).filter(
      (p): p is Product => p !== undefined
    );
  }, []);

  if (!lines.length) {
    return (
      <div className="cart-page">
        <div className="cart-page__empty-wrap">
          <div className="cart-empty-panel">
            <h1 className="cart-empty-panel__title">Your cart is empty</h1>
            <p className="cart-empty-panel__text">
              Add products from Shop or your favorites, then return here to review your order.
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

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        <section className="cart-main" aria-labelledby="cart-items-heading">
          <div className="cart-main__left">
            <header className="cart-main__head">
              <h1 id="cart-items-heading" className="cart-main__title">
                Items
              </h1>
              <div className="cart-main__head-rule" aria-hidden="true" />
            </header>

            <div className="cart-main__lines">
              {lines.map((line) => (
                <CartLineRow
                  key={line.productId}
                  line={line}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}
            </div>

            <div className="cart-subscribe-upsell">
              <p className="cart-subscribe-upsell__title">Save time with subscription</p>
              <p className="cart-subscribe-upsell__sub">
                Set frequency once. Skip or cancel anytime.
              </p>
              <div className="cart-subscribe-upsell__freq" role="group" aria-label="Delivery frequency">
                <button
                  type="button"
                  className={
                    frequency === "2w"
                      ? "cart-freq-btn is-active"
                      : "cart-freq-btn"
                  }
                  onClick={() => setFrequency("2w")}
                >
                  Every 2 weeks
                </button>
                <button
                  type="button"
                  className={
                    frequency === "monthly"
                      ? "cart-freq-btn is-active"
                      : "cart-freq-btn"
                  }
                  onClick={() => setFrequency("monthly")}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  className={
                    frequency === "6w"
                      ? "cart-freq-btn is-active"
                      : "cart-freq-btn"
                  }
                  onClick={() => setFrequency("6w")}
                >
                  Every 6 weeks
                </button>
              </div>
              <button
                type="button"
                className="cart-pill-btn cart-subscribe-upsell__cta"
                onClick={() => navigate("/subscriptions")}
              >
                Start subscription
              </button>
            </div>
          </div>

          <aside className="cart-summary" aria-labelledby="cart-summary-heading">
            <h2 id="cart-summary-heading" className="cart-summary__title">
              Order summary
            </h2>

            <dl className="cart-summary__lines">
              <div className="cart-summary__row">
                <dt>Subtotal</dt>
                <dd>{subtotalRon} RON</dd>
              </div>
              <div className="cart-summary__row">
                <dt>Shipping</dt>
                <dd>{shippingRon} RON</dd>
              </div>
            </dl>

            {!qualifiesFreeShipping && (
              <p className="cart-summary__hint">
                Add {amountToFreeRon} RON to get free shipping
              </p>
            )}

            <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />

            <dl className="cart-summary__lines">
              <div className="cart-summary__row">
                <dt>Discount</dt>
                <dd>−{discountRon} RON</dd>
              </div>
            </dl>

            <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />

            <p className="cart-summary__total">
              <span>Total</span>
              <span>{totalRon} RON</span>
            </p>

            <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />

            <div className="cart-summary__promo">
              <label className="cart-summary__promo-label" htmlFor="cart-promo">
                Promo code
              </label>
              <div className="cart-summary__promo-row">
                <input
                  id="cart-promo"
                  className="cart-summary__promo-input"
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value);
                    setPromoError(false);
                  }}
                  placeholder="Promo code"
                  autoComplete="off"
                />
                <button type="button" className="cart-summary__promo-apply" onClick={applyPromo}>
                  Apply
                </button>
              </div>
              {promoError ? (
                <p className="cart-summary__promo-msg" role="status">
                  Code not recognized. Try peak or altitude10.
                </p>
              ) : null}
            </div>

            <button
              type="button"
              className="cart-pill-btn cart-summary__checkout"
              onClick={() => navigate("/pay")}
            >
              Checkout
            </button>

            <p className="cart-summary__foot">
              Ships in 24 to 48h. Tracking by email.
            </p>
          </aside>
        </section>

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

        <section className="cart-cross" aria-labelledby="cart-cross-heading">
          <h2 id="cart-cross-heading" className="cart-cross__title">
            Add to your order
          </h2>

          <div className="cart-cross__grid">
            {crossSell.map((p, index) => {
              const isPopular = index === 1;
              const ron = eurToRon(p.price);
              return (
                <article key={p.id} className="cart-cross-card">
                  {isPopular ? (
                    <span className="cart-cross-card__tag">Most popular</span>
                  ) : null}
                  <div className="cart-cross-card__inner">
                    <img src={p.image} alt={p.name} className="cart-cross-card__img" />
                    <div className="cart-cross-card__copy">
                      <h3 className="cart-cross-card__name">{p.name}</h3>
                      <p className="cart-cross-card__desc">
                        Best for daily espresso.
                      </p>
                      <p className="cart-cross-card__price">{ron} RON</p>
                      <button
                        type="button"
                        className="cart-cross-card__btn"
                        onClick={() => addToCart(p.id)}
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
