import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { ShopProductCard } from "../components/cards/ShopProductCard";
import { Input } from "../components/ui/Input";
import { StatusState } from "../components/ui/StatusState";
import { products } from "../data/mockStore";
import type { Product } from "../types/store";
import "../styles/ShopPage.css";

const COFFEE_CATEGORIES = ["Single Origin", "Blend", "Capsules", "Decaf"] as const;

const SHOP_CATEGORY_OPTIONS = [
  { slug: "all", label: "All products" },
  { slug: "products", label: "Products" },
  { slug: "coffee", label: "Coffee" },
  { slug: "single-origin", label: "Single origin" },
  { slug: "blend", label: "Blends" },
  { slug: "capsules", label: "Capsules" },
  { slug: "decaf", label: "Decaf" },
  { slug: "accessories", label: "Accessories" },
  { slug: "merch", label: "Merch" },
  { slug: "tea", label: "Tea" }
] as const;

type CategorySlug = (typeof SHOP_CATEGORY_OPTIONS)[number]["slug"];

function productMatchesCategory(product: Product, slug: CategorySlug): boolean {
  switch (slug) {
    case "all":
    case "products":
      return true;
    case "coffee":
      return COFFEE_CATEGORIES.includes(
        product.category as (typeof COFFEE_CATEGORIES)[number]
      );
    case "single-origin":
      return product.category === "Single Origin";
    case "blend":
      return product.category === "Blend";
    case "capsules":
      return product.category === "Capsules";
    case "decaf":
      return product.category === "Decaf";
    case "accessories":
      return product.category === "Accessories";
    case "merch":
      return product.category === "Merch";
    case "tea":
      return product.category === "Tea";
    default:
      return true;
  }
}

function isCategorySlug(value: string | null): value is CategorySlug {
  return SHOP_CATEGORY_OPTIONS.some((o) => o.slug === value);
}

export const ShopPage = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSearch = searchParams.get("search") ?? "";
  const categoryParam = searchParams.get("category");
  const categorySlug: CategorySlug =
    categoryParam && isCategorySlug(categoryParam) ? categoryParam : "all";

  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const filterWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearch(currentSearch);
  }, [currentSearch]);

  useEffect(() => {
    if (location.state && (location.state as { focusSearch?: boolean }).focusSearch) {
      inputRef.current?.focus();
    }
  }, [location.key, location.state]);

  useEffect(() => {
    if (!filterOpen) {
      return;
    }
    const onDoc = (e: MouseEvent) => {
      if (!filterWrapRef.current?.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [filterOpen]);

  const selectedFilterLabel = useMemo(
    () => SHOP_CATEGORY_OPTIONS.find((o) => o.slug === categorySlug)?.label ?? "All products",
    [categorySlug]
  );

  const updateSearchParams = useCallback(
    (next: { search?: string; category?: CategorySlug }) => {
      setSearchParams(
        (prev) => {
          const p = new URLSearchParams(prev);
          if (next.search !== undefined) {
            if (next.search) {
              p.set("search", next.search);
            } else {
              p.delete("search");
            }
          }
          if (next.category !== undefined) {
            if (next.category === "all") {
              p.delete("category");
            } else {
              p.set("category", next.category);
            }
          }
          return p;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return products.filter((product) => {
      if (!productMatchesCategory(product, categorySlug)) {
        return false;
      }
      if (!q) {
        return true;
      }
      const story = `${product.description} ${product.longDescription ?? ""}`;
      return `${product.name} ${product.origin} ${story}`.toLowerCase().includes(q);
    });
  }, [search, categorySlug]);

  const selectCategory = (slug: CategorySlug) => {
    updateSearchParams({ category: slug });
    setFilterOpen(false);
  };

  return (
    <div className="shop-page">
      <div className="shop-page-inner">
        <div className="shop-toolbar">
          <h1 className="shop-page-title">Shop</h1>
          <div className="shop-toolbar-right">
            <div className="shop-search-pill">
              <Input
                ref={inputRef}
                className="shop-search-input"
                value={search}
                onChange={(event) => {
                  const value = event.target.value;
                  setSearch(value);
                  updateSearchParams({ search: value });
                }}
                placeholder="Search"
                aria-label="Search products"
              />
              <span className="shop-search-divider" aria-hidden />
              <div className="shop-filter-dropdown" ref={filterWrapRef}>
                <button
                  type="button"
                  className="shop-filter-trigger"
                  onClick={() => setFilterOpen((o) => !o)}
                  aria-expanded={filterOpen}
                  aria-haspopup="listbox"
                  aria-label={`Filter: ${selectedFilterLabel}. Open category menu`}
                >
                  <span className="shop-filter-trigger-label">filter</span>
                  <span className="shop-filter-trigger-value">{selectedFilterLabel}</span>
                  <svg
                    className={`shop-filter-chevron ${filterOpen ? "is-open" : ""}`}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path
                      fill="currentColor"
                      d="M7 10l5 5 5-5H7z"
                    />
                  </svg>
                </button>
                {filterOpen ? (
                  <ul className="shop-filter-menu" role="listbox">
                    {SHOP_CATEGORY_OPTIONS.map((opt) => (
                      <li key={opt.slug} role="none">
                        <button
                          type="button"
                          role="option"
                          aria-selected={opt.slug === categorySlug}
                          className={`shop-filter-option ${opt.slug === categorySlug ? "is-active" : ""}`}
                          onClick={() => selectCategory(opt.slug)}
                        >
                          {opt.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>
        </div>
        <section className="shop-products">
          {filtered.length ? (
            filtered.map((product) => <ShopProductCard key={product.id} product={product} />)
          ) : (
            <div className="shop-empty">
              <StatusState title="No Products Found" message="Try another search term or browse categories." />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
