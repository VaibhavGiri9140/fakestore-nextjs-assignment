"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { getProduct } from "@/services/productService";
import type { Product } from "@/types";
import { capitalize, formatPrice } from "@/utils/format";
import ErrorMessage from "./ErrorMessage";
import Spinner from "./Spinner";
import StarRating from "./StarRating";

export default function ProductDetails({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setProduct(await getProduct(id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load product.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  return (
    <>
      <Link href="/" className="back-link">
        ← Back to products
      </Link>

      {loading && <Spinner label="Loading product..." />}
      {!loading && error && <ErrorMessage message={error} onRetry={load} />}
      {!loading && product && (
        <article className="details">
          <div className="details__image">
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "contain" }}
            />
          </div>
          <div className="details__info">
            <span className="badge">{capitalize(product.category)}</span>
            <h1>{product.title}</h1>
            <StarRating rate={product.rating.rate} count={product.rating.count} />
            <p className="details__price">{formatPrice(product.price)}</p>
            <h2>Description</h2>
            <p>{product.description}</p>
          </div>
        </article>
      )}
    </>
  );
}
