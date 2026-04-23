import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { PageFrame } from "./PageFrame";
import "../styles/SettingsPage.css";

export const SettingsPage = () => {
  const navigate = useNavigate();
  return (
    <PageFrame title="Settings" subtitle="Email & notifications (stub).">
      <div className="settings-list">
        <div className="card settings-option settings-option--row">
          <div>
            <strong>Orders</strong>
            <p className="settings-option__hint">Open your receipts and each item you ordered.</p>
          </div>
          <Button variant="primary" type="button" onClick={() => navigate("/account/orders")}>
            My orders
          </Button>
        </div>
        <label className="card settings-option">
          <input type="checkbox" defaultChecked />
          Email updates for new drops
        </label>
        <label className="card settings-option">
          <input type="checkbox" defaultChecked />
          Wishlist low-stock alerts
        </label>
        <Button variant="secondary">Save preferences</Button>
      </div>
    </PageFrame>
  );
};
