import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const AppLayout = () => {
  const { pathname } = useLocation();
  const aboutFlush = pathname === "/about";
  const subscriptionsFlush = pathname === "/subscriptions";
  const cartFlush = pathname === "/cart";
  const wishlistFlush = pathname === "/wishlist";
  const checkoutFlush = pathname === "/pay";
  const accountFlush = pathname === "/account";
  const contactFlush = pathname === "/contact";
  const mainFlush =
    aboutFlush ||
    subscriptionsFlush ||
    cartFlush ||
    wishlistFlush ||
    checkoutFlush ||
    accountFlush ||
    contactFlush;

  return (
    <div className="app-shell">
      <ScrollRestoration />
      <Header />
      <main
        className={
          aboutFlush
            ? "main--about-flush"
            : subscriptionsFlush
              ? "main--subscriptions-flush"
              : cartFlush || wishlistFlush || checkoutFlush || accountFlush || contactFlush
                ? "main--cart-flush"
                : undefined
        }
        style={{
          padding: mainFlush ? "0" : "1.5rem 0 2rem",
        }}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
