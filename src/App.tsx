import { RouterProvider } from "react-router-dom";
import { AccountAuthProvider } from "./account/AccountAuthProvider";
import { CartProvider } from "./cart/CartContext";
import { router } from "./router";
import { ThemeProvider } from "./theme/ThemeContext";
import { WishlistProvider } from "./wishlist/WishlistContext";

const App = () => {
  return (
    <ThemeProvider>
      <AccountAuthProvider>
        <WishlistProvider>
          <CartProvider>
            <RouterProvider
              router={router}
              future={{ v7_startTransition: true }}
            />
          </CartProvider>
        </WishlistProvider>
      </AccountAuthProvider>
    </ThemeProvider>
  );
};

export default App;
