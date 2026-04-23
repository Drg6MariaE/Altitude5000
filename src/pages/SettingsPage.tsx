import { Button } from "../components/ui/Button";
import { PageFrame } from "./PageFrame";
import "../styles/SettingsPage.css";

export const SettingsPage = () => {
  return (
    <PageFrame title="Settings" subtitle="Email & notifications (stub).">
      <div className="settings-list">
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
