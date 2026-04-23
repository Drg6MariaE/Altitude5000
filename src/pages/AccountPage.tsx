import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { AuthProviderId } from "../account/authContext";
import { useAccountAuth } from "../account/useAccountAuth";
import { AccountAuthPanel } from "../components/account/AccountAuthPanel";
import { Input } from "../components/ui/Input";
import { useTheme } from "../theme/useTheme";
import "../styles/CartPage.css";
import "../styles/AccountPage.css";
import "../styles/CartShellDark.css";

function providerLabel(p: AuthProviderId): string {
  switch (p) {
    case "google":
      return "Google";
    case "apple":
      return "Apple";
    default:
      return "Email";
  }
}

export const AccountPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { user, signOut } = useAccountAuth();

  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [phone, setPhone] = useState("+40 000 000 000");
  const [wishlistSignInBanner, setWishlistSignInBanner] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfileEmail(user.email);
    }
  }, [user]);

  useEffect(() => {
    const st = location.state as { wishlistSignIn?: boolean } | undefined;
    if (st?.wishlistSignIn) {
      setWishlistSignInBanner(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.pathname, location.state, navigate]);

  useEffect(() => {
    if (user) {
      setWishlistSignInBanner(false);
    }
  }, [user]);

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        <section className="cart-main" aria-labelledby="account-heading">
          <div className="cart-main__left account-page__left">
            <header className="cart-main__head">
              <h1 id="account-heading" className="cart-main__title">
                {user ? "Account" : "Sign in or register"}
              </h1>
              <div className="cart-main__head-rule" aria-hidden="true" />
            </header>

            {!user ? (
              <>
                {wishlistSignInBanner ? (
                  <p className="account-page__wishlist-banner" role="status">
                    Sign in or create an account to save items to your wishlist.
                  </p>
                ) : null}
                <AccountAuthPanel />
              </>
            ) : (
              <>
                <div className="account-page__form">
                  <h2 className="account-page__section-title">Profile</h2>
                  <Input
                    autoComplete="name"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                  />
                  <Input
                    type="email"
                    autoComplete="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                  />
                  <Input
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <button type="button" className="cart-pill-btn account-page__save">
                    Save profile
                  </button>

                  <h2 className="account-page__section-title">Orders</h2>
                  <p className="account-page__orders-intro">
                    Review order summaries and line items from your account.
                  </p>
                  <button
                    type="button"
                    className="cart-pill-btn cart-pill-btn--dark account-page__orders-btn"
                    onClick={() => navigate("/account/orders")}
                  >
                    My orders
                  </button>

                  <h2 className="account-page__section-title">Preferences</h2>
                  <label className="account-page__check">
                    <input type="checkbox" defaultChecked />
                    <span>Email updates for new drops</span>
                  </label>
                  <label className="account-page__check">
                    <input type="checkbox" defaultChecked />
                    <span>Wishlist low-stock alerts</span>
                  </label>
                  <div className="account-page__actions">
                    <button type="button" className="cart-pill-btn account-page__btn-outline">
                      Save preferences
                    </button>
                  </div>
                </div>

                <div className="cart-subscribe-upsell">
                  <p className="cart-subscribe-upsell__title">Questions about your order?</p>
                  <p className="cart-subscribe-upsell__sub">
                    We are happy to help — reach out anytime.
                  </p>
                  <button
                    type="button"
                    className="cart-pill-btn cart-subscribe-upsell__cta"
                    onClick={() => navigate("/contact")}
                  >
                    Contact us
                  </button>
                </div>
              </>
            )}

            {!user ? (
              <div className="cart-subscribe-upsell">
                <p className="cart-subscribe-upsell__title">Need help before you sign in?</p>
                <p className="cart-subscribe-upsell__sub">Reach our team for orders and delivery.</p>
                <button
                  type="button"
                  className="cart-pill-btn cart-subscribe-upsell__cta"
                  onClick={() => navigate("/contact")}
                >
                  Contact us
                </button>
              </div>
            ) : null}
          </div>

          <aside className="cart-summary" aria-labelledby="account-overview-heading">
            <h2 id="account-overview-heading" className="cart-summary__title">
              Overview
            </h2>

            <dl className="cart-summary__lines">
              <div className="cart-summary__row">
                <dt>Status</dt>
                <dd>{user ? "Signed in" : "Signed out"}</dd>
              </div>
              {user ? (
                <>
                  <div className="cart-summary__row">
                    <dt>Email</dt>
                    <dd className="account-page__summary-email">{user.email}</dd>
                  </div>
                  <div className="cart-summary__row">
                    <dt>Signed in with</dt>
                    <dd>{providerLabel(user.authProvider)}</dd>
                  </div>
                </>
              ) : null}
              <div className="cart-summary__row">
                <dt>Theme</dt>
                <dd>{theme === "dark" ? "Dark" : "Light"}</dd>
              </div>
            </dl>

            <div className="cart-summary__rule cart-summary__rule--between" aria-hidden="true" />

            <button
              type="button"
              className="cart-pill-btn cart-summary__checkout account-page__theme-toggle"
              onClick={toggleTheme}
            >
              {theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            </button>

            {user ? (
              <button
                type="button"
                className="cart-pill-btn cart-pill-btn--dark cart-summary__checkout account-page__signout"
                onClick={signOut}
              >
                Sign out
              </button>
            ) : null}

            <p className="cart-summary__hint account-page__hint">
              {user ? "Quick links to your shopping activity." : "Sign in to unlock account tools and history."}
            </p>

            <div className="account-page__summary-btns">
              <button
                type="button"
                className="cart-pill-btn cart-pill-btn--dark cart-summary__checkout"
                onClick={() => navigate("/shop")}
              >
                Shop
              </button>
              <button
                type="button"
                className="cart-pill-btn account-page__summary-secondary"
                onClick={() => navigate("/account/orders")}
              >
                My orders
              </button>
              <button
                type="button"
                className="cart-pill-btn account-page__summary-secondary"
                onClick={() => navigate("/cart")}
              >
                Cart
              </button>
              <button
                type="button"
                className="cart-pill-btn account-page__summary-secondary"
                onClick={() => navigate("/wishlist")}
              >
                Wishlist
              </button>
            </div>

            <p className="cart-summary__foot">
              {user ? "You are signed in on this browser." : "Create an account or sign in to continue."}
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
      </div>
    </div>
  );
};
