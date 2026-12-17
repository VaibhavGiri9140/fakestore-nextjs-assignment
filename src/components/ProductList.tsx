"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getCategories, getProducts } from "@/services/productService";
import type { Product, SortOption } from "@/types";
import { filterAndSortProducts } from "@/utils/filterProducts";
import EmptyState from "./EmptyState";
import ErrorMessage from "./ErrorMessage";
import Filters from "./Filters";
import ProductCard from "./ProductCard";
import Spinner from "./Spinner";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortOption>("default");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Both requests run in parallel
      const [productData, categoryData] = await Promise.all([getProducts(), getCategories()]);
      setProducts(productData);
      setCategories(categoryData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load products.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial data fetch on mount
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  // Recomputed only when the data or one of the controls changes
  const visible = useMemo(
    () => filterAndSortProducts(products, { search, category, sort }),
    [products, search, category, sort]
  );

  const reset = () => {
    setSearch("");
    setCategory("all");
    setSort("default");
  };

  if (loading) return <Spinner label="Loading products..." />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;

  return (
    <>
      <Filters
        search={search}
        category={category}
        sort={sort}
        categories={categories}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onReset={reset}
      />

      {/* Announced to screen readers whenever the result count changes */}
      <p className="results-count" role="status" aria-live="polite">
        Showing {visible.length} of {products.length} products
      </p>

      {visible.length === 0 ? (
        <EmptyState
          title="No products found"
          message="Try a different search term or category."
          action={{ label: "Clear filters", onClick: reset }}
        />
      ) : (
        <ul className="grid">
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
