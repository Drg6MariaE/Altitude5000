import { Navigate, createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { AccountOrdersPage } from "./pages/AccountOrdersPage";
import { AccountPage } from "./pages/AccountPage";
import { AdminAccessPage } from "./pages/AdminAccessPage";
import { AdminProtectedPage } from "./pages/AdminProtectedPage";
import { AboutPage } from "./pages/AboutPage";
import { CartPage } from "./pages/CartPage";
import { CategoriesPage } from "./pages/CategoriesPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { SettingsPage } from "./pages/SettingsPage";
import { ShopPage } from "./pages/ShopPage";
import { SubscriptionsPage } from "./pages/SubscriptionsPage";
import { WishlistPage } from "./pages/WishlistPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "shop/:slug", element: <ProductDetailPage /> },
      { path: "shop", element: <ShopPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "about-us", element: <Navigate to="/about" replace /> },
      { path: "aboutpage", element: <Navigate to="/about" replace /> },
      { path: "contact", element: <ContactPage /> },
      { path: "categories", element: <CategoriesPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "wishlist", element: <WishlistPage /> },
      { path: "pay", element: <CheckoutPage /> },
      { path: "account/orders", element: <AccountOrdersPage /> },
      { path: "account", element: <AccountPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "subscriptions", element: <SubscriptionsPage /> },
      { path: "admin-access", element: <AdminAccessPage /> },
      { path: "admin", element: <AdminProtectedPage /> },
      { path: "*", element: <NotFoundPage /> }
    ]
  }
]);
