import { useNavigate } from "react-router-dom";
import { useAccountAuth } from "../account/useAccountAuth";
import { useWishlist } from "./useWishlist";

// Guests can remove saved items; adding needs sign-in.
export function useProtectedWishlistToggle() {
  const navigate = useNavigate();
  const { user } = useAccountAuth();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const toggle = (productId: string) => {
    const alreadySaved = isInWishlist(productId);
    if (!user && !alreadySaved) {
      navigate("/account", { state: { wishlistSignIn: true } });
      return;
    }
    toggleWishlist(productId);
  };

  return { toggle, isInWishlist };
}
