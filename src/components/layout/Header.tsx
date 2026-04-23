import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useCart } from "../../cart/useCart";
import { useWishlist } from "../../wishlist/useWishlist";
import { brandAssets } from "../../data/assets";
import { Container } from "../ui/Container";
import "../../styles/Header.css";

const navLinkClass =
  (to: string) =>
  ({ isActive }: { isActive: boolean }) =>
    [
      "site-header-link",
      to === "/shop" || to === "/subscriptions" ? "site-header-link--outlined" : "",
      isActive ? "site-header-link-active" : ""
    ]
      .filter(Boolean)
      .join(" ");

type HeaderNavItem =
  | { to: string; label: string }
  | { to: string; label: string; isHash: true };

const links: HeaderNavItem[] = [
  { to: "/shop", label: "Shop" },
  { to: "/about-us", label: "AboutUs" },
  { to: "#contact", label: "Contact", isHash: true },
  { to: "/subscriptions", label: "Subscribe" },
];

function isHashNavItem(
  item: HeaderNavItem,
): item is Extract<HeaderNavItem, { isHash: true }> {
  return "isHash" in item && item.isHash === true;
}

export const Header = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => window.innerWidth <= 680
  );

  const renderDesktopNavItem = (item: HeaderNavItem) => {
    if (isHashNavItem(item)) {
      return (
        <Link key={item.to} to={item.to} className="site-header-link">
          {item.label}
        </Link>
      );
    }
    return (
      <NavLink key={item.to} to={item.to} className={navLinkClass(item.to)}>
        {item.label}
      </NavLink>
    );
  };

  const renderMobileNavItem = (item: HeaderNavItem) => {
    if (isHashNavItem(item)) {
      return (
        <Link
          key={`mobile-inline-${item.to}`}
          to={item.to}
          className="header-mobile-link"
          onClick={() => setMobileMenuOpen(false)}
        >
          {item.label}
        </Link>
      );
    }
    return (
      <NavLink
        key={`mobile-inline-${item.to}`}
        to={item.to}
        className={({ isActive }) =>
          [
            "header-mobile-link",
            item.to === "/shop" || item.to === "/subscriptions"
              ? "header-mobile-link--outlined"
              : "",
            isActive ? "header-mobile-link-active" : "",
          ]
            .filter(Boolean)
            .join(" ")
        }
      >
        {item.label}
      </NavLink>
    );
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 680;
      setIsMobileViewport(mobile);
      if (!mobile) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="header-shell">
        <Container>
          <div className="site-header-frame">
            <div className="site-header-main">
              <div className="site-header-left-slot">
                <button
                  type="button"
                  className="header-mobile-menu-toggle"
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-nav-panel"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                >
                  <span className="header-mobile-menu-line" />
                  <span className="header-mobile-menu-line" />
                  <span className="header-mobile-menu-line" />
                </button>
                <div className="site-header-icons">
                  <button
                    type="button"
                    className="site-header-search-toggle"
                    aria-label="Open search in shop page"
                    onClick={() => navigate("/shop", { state: { focusSearch: true } })}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="site-header-icon-svg"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="6.2" />
                      <path d="M16 16l4 4" />
                    </svg>
                  </button>
                  <Link
                    to="/account"
                    aria-label="Account"
                    className="site-header-icon-link"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="site-header-icon-svg"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="8" r="3.5" />
                      <path d="M5 20c0-3.5 3.1-5.8 7-5.8s7 2.3 7 5.8" />
                    </svg>
                  </Link>
                </div>
              </div>

              <nav
                className={
                  mobileMenuOpen && isMobileViewport
                    ? "site-header-nav site-header-nav-mobile-open"
                    : "site-header-nav"
                }
                aria-label="Primary"
              >
                {links.slice(0, 2).map(renderDesktopNavItem)}
                {mobileMenuOpen && isMobileViewport ? (
                  <div
                    className="header-mobile-inline"
                    aria-label="Mobile menu"
                  >
                    <div className="header-mobile-inline-links">
                      {links.map(renderMobileNavItem)}
                    </div>
                    <div className="header-mobile-actions">
                      <button
                        type="button"
                        className="header-mobile-action-btn"
                        aria-label="Open search in shop page"
                        onClick={() => {
                          navigate("/shop", { state: { focusSearch: true } });
                          setMobileMenuOpen(false);
                        }}
                      >
                        Search
                      </button>
                      <Link to="/account" className="header-mobile-action-link">
                        Account
                      </Link>
                      <Link
                        to="/wishlist"
                        className="header-mobile-action-link header-mobile-wishlist-link"
                      >
                        Wishlist
                        {wishlistCount > 0 ? (
                          <span className="header-cart-badge header-cart-badge--inline">
                            {wishlistCount > 99 ? "99+" : wishlistCount}
                          </span>
                        ) : null}
                      </Link>
                      <Link to="/cart" className="header-mobile-action-link header-mobile-cart-link">
                        Cart
                        {cartCount > 0 ? (
                          <span className="header-cart-badge header-cart-badge--inline">{cartCount}</span>
                        ) : null}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <Link
                    to="/"
                    aria-label="Go to home page"
                    className="site-header-logo-wrap"
                  >
                    <span className="header-mobile-brand-text">
                      Altitude5000
                    </span>
                    <img
                      src={brandAssets.logo}
                      alt="Altitude5000 logo"
                      className="site-header-logo"
                    />
                  </Link>
                )}
                {links.slice(2).map(renderDesktopNavItem)}
              </nav>

              <div className="site-header-right-slot">
                <div className="site-header-icons">
                  <Link
                    to="/wishlist"
                    aria-label={
                      wishlistCount > 0
                        ? `Wishlist, ${wishlistCount} items`
                        : "Wishlist"
                    }
                    className="site-header-icon-link site-header-wishlist-link"
                  >
                    <span className="header-cart-icon-wrap">
                      <svg
                        viewBox="0 0 24 24"
                        className="site-header-icon-svg"
                        aria-hidden="true"
                      >
                        <path d="M12.1 21.35l-1.1-1C5.14 15.24 2 12.39 2 8.99 2 6.2 4.2 4 6.99 4c1.57 0 3.08.73 4.01 1.87A5.28 5.28 0 0 1 15.01 4C17.8 4 20 6.2 20 8.99c0 3.4-3.14 6.25-8.9 11.36l-1.01 1z" />
                      </svg>
                      {wishlistCount > 0 ? (
                        <span className="header-cart-badge">
                          {wishlistCount > 99 ? "99+" : wishlistCount}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                  <Link
                    to="/cart"
                    aria-label={
                      cartCount > 0 ? `Shopping cart, ${cartCount} items` : "Shopping cart"
                    }
                    className="site-header-icon-link site-header-cart-link"
                  >
                    <span className="header-cart-icon-wrap">
                      <svg
                        viewBox="0 0 30 24"
                        className="site-header-icon-svg site-header-cart-svg"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="20" r="1.7" />
                        <circle cx="21" cy="20" r="1.7" />
                        <path d="M2 3h3l2.3 11.3h14.4L24 7H8" />
                      </svg>
                      {cartCount > 0 ? (
                        <span className="header-cart-badge">{cartCount > 99 ? "99+" : cartCount}</span>
                      ) : null}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <p className="site-header-shipping-view">
              <span className="site-header-shipping-text">
                Transport gratuit la comenzi peste 150 lei
              </span>
            </p>
          </div>
        </Container>
      </header>
    </>
  );
};
