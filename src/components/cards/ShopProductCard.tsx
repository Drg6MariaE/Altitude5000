import { Link } from "react-router-dom";
import type { Product } from "../../types/store";
import { useCart } from "../../cart/useCart";
import { getProductDetailText } from "../../data/productGallery";
import { useAccountAuth } from "../../account/useAccountAuth";
import { useProtectedWishlistToggle } from "../../wishlist/useProtectedWishlistToggle";
import { formatPriceRon } from "../../utils/currency";

interface ShopProductCardProps {
  product: Product;
}

export const ShopProductCard = ({ product }: ShopProductCardProps) => {
  const { addToCart } = useCart();
  const { user } = useAccountAuth();
  const { toggle, isInWishlist } = useProtectedWishlistToggle();
  const liked = isInWishlist(product.id);

  return (
    <article className="shop-product-card">
      <div className="shop-product-card-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="shop-product-card-image"
          loading="lazy"
        />
      </div>
      <div className="shop-product-card-body">
        <h3 className="shop-product-card-title">{product.name}</h3>
        <p className="shop-product-card-desc">
          {getProductDetailText(product)}
        </p>
        <p className="shop-product-card-price">{formatPriceRon(product.price)}</p>
        <div className="shop-product-card-actions">
          <span className="shop-product-card-stock">
            stock: {product.stock}
          </span>
          <div className="shop-product-card-actions-btns">
            <button
              type="button"
              className="btn btn-primary shop-product-card-btn"
              onClick={() => addToCart(product.id)}
            >
              buy
            </button>
            <Link
              to={`/shop/${product.slug}`}
              className="btn btn-primary shop-product-card-btn shop-product-card-btn-link"
            >
              more
            </Link>
            <button
              type="button"
              className={`shop-product-card-fav ${liked ? "is-active" : ""}`}
              onClick={() => toggle(product.id)}
              aria-label={
                liked
                  ? "Remove from wishlist"
                  : user
                    ? "Add to wishlist"
                    : "Sign in to add to wishlist"
              }
            >
              <svg
                className="shop-product-card-fav-icon"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden
              >
                <path
                  fill="currentColor"
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
