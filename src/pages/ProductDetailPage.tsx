import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useCart } from "../cart/useCart";
import {
  getProductBySlug,
  getProductDetailText,
  getProductGalleryImages,
} from "../data/productGallery";
import { getReviewsForProduct } from "../data/productReviews";
import { useAccountAuth } from "../account/useAccountAuth";
import { useProtectedWishlistToggle } from "../wishlist/useProtectedWishlistToggle";
import { formatPriceRon } from "../utils/currency";
import "../styles/ProductDetailPage.css";

const StarRow = ({ rating }: { rating: number }) => {
  const rounded = Math.min(5, Math.max(0, Math.round(rating)));
  return (
    <span
      className="product-detail-stars"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={
            i <= rounded ? "product-detail-star is-on" : "product-detail-star"
          }
        >
          ★
        </span>
      ))}
    </span>
  );
};

export const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart } = useCart();
  const { user } = useAccountAuth();
  const { toggle, isInWishlist } = useProtectedWishlistToggle();
  const product = useMemo(() => getProductBySlug(slug), [slug]);

  const images = useMemo(
    () => (product ? getProductGalleryImages(product) : []),
    [product],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);
  const detailText = product ? getProductDetailText(product) : "";
  const reviews = product ? getReviewsForProduct(product.id) : [];
  const liked = product ? isInWishlist(product.id) : false;

  if (!slug) {
    return <Navigate to="/shop" replace />;
  }

  if (!product) {
    return <Navigate to="/shop" replace />;
  }

  const mainSrc = images[activeIndex] ?? product.image;

  return (
    <div className="product-detail-page">
      <div className="product-detail-inner">
        <nav className="product-detail-breadcrumb" aria-label="Breadcrumb">
          <Link to="/shop" className="product-detail-breadcrumb-link">
            Shop
          </Link>
          <span className="product-detail-breadcrumb-sep" aria-hidden>
            /
          </span>
          <span className="product-detail-breadcrumb-current">
            {product.name}
          </span>
        </nav>

        <div className="product-detail-hero">
          <div className="product-detail-gallery">
            <div className="product-detail-main-image-wrap">
              <img
                src={mainSrc}
                alt={product.name}
                className="product-detail-main-image"
                width={800}
                height={800}
              />
            </div>
            {images.length > 1 ? (
              <ul className="product-detail-thumbs" aria-label="Product images">
                {images.map((src, index) => (
                  <li key={`${src}-${index}`}>
                    <button
                      type="button"
                      className={`product-detail-thumb ${index === activeIndex ? "is-active" : ""}`}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-current={index === activeIndex ? "true" : undefined}
                    >
                      <img src={src} alt="" width={120} height={120} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="product-detail-buy">
            <p className="product-detail-meta">
              {product.category} · {product.origin}
            </p>
            <h1 className="product-detail-title">{product.name}</h1>
            <div className="product-detail-rating-row">
              <StarRow rating={product.rating} />
              <span className="product-detail-rating-num">
                {product.rating.toFixed(1)}
              </span>
              <span className="product-detail-stock">
                stock: {product.stock}
              </span>
            </div>
            <p className="product-detail-price">{formatPriceRon(product.price)}</p>
            <div className="product-detail-actions">
              <button
                type="button"
                className="btn btn-primary product-detail-btn cart"
                onClick={() => addToCart(product.id)}
              >
                Add to cart
              </button>
              <button
                type="button"
                className={`product-detail-btn wish ${liked ? "is-active" : ""}`}
                onClick={() => toggle(product.id)}
                aria-label={
                  liked
                    ? "Remove from wishlist"
                    : user
                      ? "Add to wishlist"
                      : "Sign in to add to wishlist"
                }
              >
                ♥
              </button>
            </div>
          </div>
        </div>

        <section
          className="product-detail-section"
          aria-labelledby="product-detail-about"
        >
          <h2
            id="product-detail-about"
            className="product-detail-section-title"
          >
            About this product
          </h2>
          <p className="product-detail-body">{detailText}</p>
        </section>

        <section
          className="product-detail-section"
          aria-labelledby="product-detail-reviews"
        >
          <h2
            id="product-detail-reviews"
            className="product-detail-section-title"
          >
            Reviews
          </h2>
          {reviews.length ? (
            <ul className="product-detail-review-list">
              {reviews.map((r) => (
                <li key={r.id} className="product-detail-review-card">
                  <div className="product-detail-review-head">
                    <StarRow rating={r.rating} />
                    <time
                      className="product-detail-review-date"
                      dateTime={r.date}
                    >
                      {new Date(r.date).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  {r.title ? (
                    <p className="product-detail-review-title">{r.title}</p>
                  ) : null}
                  <p className="product-detail-review-author">{r.author}</p>
                  <p className="product-detail-review-text">{r.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="product-detail-no-reviews">
              No reviews yet. Be the first to share your experience.
            </p>
          )}
        </section>

        <p className="product-detail-back">
          <Link to="/shop" className="product-detail-breadcrumb-link">
            ← Back to shop
          </Link>
        </p>
      </div>
    </div>
  );
};
