import { apiFetch } from "./api";
import type { Product } from "@/types";

export function getProducts(): Promise<Product[]> {
  return apiFetch<Product[]>("/products");
}

export function getCategories(): Promise<string[]> {
  return apiFetch<string[]>("/products/categories");
}

export async function getProduct(id: string): Promise<Product> {
  const product = await apiFetch<Product | null>(`/products/${id}`);
  // Fake Store API answers 200 with an empty body for ids that don't exist
  if (!product || typeof product !== "object") {
    throw new Error("Product not found.");
  }
  return product;
}
