import { useNavigate } from "react-router-dom";
import { clearAdminSession } from "../admin/adminAuth";
import { Button } from "../components/ui/Button";
import { products } from "../data/mockStore";
import { formatPriceRon } from "../utils/currency";
import { PageFrame } from "./PageFrame";
import "../styles/AdminPage.css";

export const AdminPage = () => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    clearAdminSession();
    navigate("/admin-access");
  };

  return (
    <PageFrame title="Admin" subtitle="Products, orders, and customers — layout preview.">
      <div className="admin-actions">
        <Button variant="secondary" onClick={handleSignOut}>
          Sign out admin
        </Button>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th align="left">Product</th>
              <th align="left">Category</th>
              <th align="left">Price</th>
              <th align="left">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="admin-table-row">
                <td className="admin-table-cell">{product.name}</td>
                <td>{product.category}</td>
                <td>{formatPriceRon(product.price)}</td>
                <td>{product.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
};
