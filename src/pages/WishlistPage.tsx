import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../cart/useCart";
import { products } from "../data/mockStore";
import type { Product } from "../types/store";
import { useWishlist } from "../wishlist/useWishlist";
import { eurToRon } from "../utils/currency";
import "../styles/CartPage.css";
import "../styles/WishlistPage.css";
import "../styles/CartShellDark.css";

const CROSS_SELL_IDS = ["p-024", "p-025", "p-026"] as const;

function WishlistLineRow({
  product,
  onRemove,
  onAddToCart
}: {
  product: Product;
  onRemove: (id: string) => void;
  onAddToCart: (id: string) => void;
}) {
  const ron = eurToRon(product.price);
  const meta = `${product.category} · ${product.origin}`;

  return (
    <article className="cart-line wishlist-line">
      <div className="cart-line__image-wrap">
        <img src={product.image} alt={product.name} className="cart-line__image" />
      </div>
      <div className="cart-line__body">
        <div className="cart-line__top">
          <div className="cart-line__text">
            <h3 className="cart-line__title">
              <Link to={`/shop/${product.slug}`} className="wishlist-line__title-link">
                {product.name}
              </Link>
            </h3>
            <p className="cart-line__meta">{meta}</p>
          </div>
          <div className="cart-line__price-block">
            <p className="cart-line__price">{ron} RON</p>
            <button
              type="button"
              className="cart-line__remove"
              onClick={() => onRemove(product.id)}
            >
              Remove
            </button>
          </div>
        </div>
        <div className="cart-line__rule" aria-hidden="true" />
        <div className="cart-line__controls wishlist-line__actions">
          <button
            type="button"
            className="cart-pill-btn wishlist-line__add"
            onClick={() => onAddToCart(product.id)}
          >
            Add to cart
          </button>
          <Link to={`/shop/${product.slug}`} className="wishlist-line__view">
            View product
          </Link>
        </div>
      </div>
    </article>
  );
}

export const WishlistPage = () => {
  const navigate = useNavigate();
  const { productIds, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const wishlistProducts = useMemo(
    () => products.filter((product) => productIds.includes(product.id)),
    [productIds]
  );

  const estimatedRon = useMemo(
    () => wishlistProducts.reduce((sum, p) => sum + eurToRon(p.price), 0),
    [wishlistProducts]
  );

  const crossSell = useMemo(() => {
    return CROSS_SELL_IDS.map((id) => products.find((p) => p.id === id)).filter(
      (p): p is Product => p !== undefined
    );
  }, []);

  if (!wishlistProducts.length) {
    return (
      <div className="cart-page">
        <div className="cart-page__empty-wrap">
          <div className="cart-empty-panel">
            <h1 className="cart-empty-panel__title">Your wishlist is empty</h1>
            <p className="cart-empty-panel__text">
              Tap the heart on products in Shop to save them here, then add to cart when you are ready.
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
        <section className="cart-main" aria-labelledby="wishlist-heading">
          <div className="cart-main__left">
            <header className="cart-main__head">
              <h1 id="wishlist-heading" className="cart-main__title">
                Saved items
              </h1>
              <div className="cart-main__head-rule" aria-hidden="true" />
            </header>

            <div className="cart-main__lines">
              {wishlistProducts.map((product) => (
                <WishlistLineRow
                  key={product.id}
                  product={product}
                  onRemove={removeFromWishlist}
                  onAddToCart={addToCart}
                />
              ))}
            </div>

            <div className="cart-subscribe-upsell">
              <p className="cart-subscribe-upsell__title">Ready when you are</p>
              <p className="cart-subscribe-upsell__sub">
                Stock updates often — move favorites to your cart before they sell out.
              </p>
              <button
                type="button"
                className="cart-pill-btn cart-subscribe-upsell__cta"
                onClick={() => navigate("/shop")}
              >
                Continue shopping
              </button>
            </div>
          </div>

          <aside className="cart-summary" aria-labelledby="wishlist-summary-heading">
            <h2 id="wishlist-summary-heading" className="cart-summary__title">
              Summary
            </h2>

            <dl className="cart-summary__lines">
              <div className="cart-summary__row">
                <dt>Items saved</dt>
                <dd>{wishlistProducts.length}</dd>
              </div>
              <div className="cart-summary__row">
                <dt>Est. value</dt>
                <dd>{estimatedRon} RON</dd>
              </div>
            </dl>

            <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />

            <p className="cart-summary__hint wishlist-page__hint">
              Prices shown in RON; cart totals may include quantity and shipping.
            </p>

            <div className="wishlist-page__summary-btns">
              <button
                type="button"
                className="cart-pill-btn cart-pill-btn--dark cart-summary__checkout"
                onClick={() => navigate("/cart")}
              >
                Go to cart
              </button>
              <button
                type="button"
                className="cart-pill-btn wishlist-page__summary-secondary"
                onClick={() => navigate("/shop")}
              >
                Continue shopping
              </button>
            </div>

            <p className="cart-summary__foot">
              Saved items stay in your list on this device until you remove them.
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

        <section className="cart-cross" aria-labelledby="wishlist-cross-heading">
          <h2 id="wishlist-cross-heading" className="cart-cross__title">
            You may also like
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
                      <p className="cart-cross-card__desc">Best for daily espresso.</p>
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
