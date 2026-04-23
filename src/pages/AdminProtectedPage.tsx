import { Navigate, useLocation } from "react-router-dom";
import { isAdminSessionActive } from "../admin/adminAuth";
import { AdminPage } from "./AdminPage";

export const AdminProtectedPage = () => {
  const location = useLocation();

  if (!isAdminSessionActive()) {
    const redirect = encodeURIComponent(location.pathname);
    return <Navigate to={`/admin-access?redirect=${redirect}`} replace />;
  }

  return <AdminPage />;
};
