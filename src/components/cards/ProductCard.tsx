import type { Product } from "../../types/store";
import { useCart } from "../../cart/useCart";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";
import { useAccountAuth } from "../../account/useAccountAuth";
import { useProtectedWishlistToggle } from "../../wishlist/useProtectedWishlistToggle";
import { formatPriceRon } from "../../utils/currency";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, getProductQuantity } = useCart();
  const { user } = useAccountAuth();
  const { toggle, isInWishlist } = useProtectedWishlistToggle();
  const currentQty = getProductQuantity(product.id);
  const liked = isInWishlist(product.id);

  return (
    <article className="card" style={{ padding: "1rem", display: "grid", gap: "0.75rem" }}>
      <div
        style={{
          background: "#212427",
          borderRadius: "0.9rem",
          minHeight: "180px",
          display: "grid",
          placeItems: "center",
          padding: "0.8rem"
        }}
      >
        <img src={product.image} alt={product.name} style={{ maxHeight: "170px", objectFit: "contain" }} />
      </div>
      <div>
        <h3 style={{ margin: "0 0 0.35rem" }}>{product.name}</h3>
        <p className="text-muted" style={{ margin: 0, fontSize: "0.92rem" }}>
          {product.origin}
        </p>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong>{formatPriceRon(product.price)}</strong>
        <span className="text-muted">Stock: {product.stock}</span>
      </div>
      <div className="product-actions">
        <Button onClick={() => addToCart(product.id)}>
          {currentQty > 0 ? `Add More (${currentQty} in cart)` : "Add to Cart"}
        </Button>
        <IconButton
          type="button"
          aria-label={
            liked
              ? "Remove from wishlist"
              : user
                ? "Add to wishlist"
                : "Sign in to add to wishlist"
          }
          className={liked ? "wishlist-heart is-active" : "wishlist-heart"}
          onClick={() => toggle(product.id)}
        >
          {liked ? "♥" : "♡"}
        </IconButton>
      </div>
    </article>
  );
};
