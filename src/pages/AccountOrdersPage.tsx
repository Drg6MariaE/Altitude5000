import { useNavigate } from "react-router-dom";
import { useAccountAuth } from "../account/useAccountAuth";
import "../styles/CartPage.css";
import "../styles/AccountPage.css";
import "../styles/CartShellDark.css";

export const AccountOrdersPage = () => {
  const navigate = useNavigate();
  const { user } = useAccountAuth();

  if (!user) {
    return (
      <div className="cart-page">
        <div className="cart-page__inner account-orders-page">
          <div className="cart-main__left account-page__left">
            <h1 className="cart-main__title">Your orders</h1>
            <p className="account-orders-page__muted">Sign in to see orders linked to your account.</p>
            <button
              type="button"
              className="cart-pill-btn cart-pill-btn--dark"
              onClick={() => navigate("/account")}
            >
              Go to Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page__inner account-orders-page">
        <div className="cart-main__left account-page__left">
          <header className="cart-main__head">
            <h1 className="cart-main__title">Your orders</h1>
            <div className="cart-main__head-rule" aria-hidden="true" />
          </header>
          <p className="account-orders-page__muted">No orders to show yet.</p>
          <button
            type="button"
            className="cart-pill-btn account-page__btn-outline"
            onClick={() => navigate("/account")}
          >
            Back to Account
          </button>
        </div>
      </div>
    </div>
  );
};
