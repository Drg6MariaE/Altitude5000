import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { PageFrame } from "./PageFrame";
import "../styles/NotFoundPage.css";

export const NotFoundPage = () => {
  return (
    <PageFrame title="Page Not Found" subtitle="Nothing at this URL.">
      <div className="not-found-actions">
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    </PageFrame>
  );
};
