import type { Product, SortOption } from "@/types";

interface Options {
  search: string;
  category: string; // "all" means no category filter
  sort: SortOption;
}

// Search, category filter and sort are applied one after the other on the same
// list, which is what makes the three controls work together.
export function filterAndSortProducts(products: Product[], { search, category, sort }: Options): Product[] {
  const query = search.trim().toLowerCase();

  const result = products.filter((p) => {
    const matchesSearch = !query || p.title.toLowerCase().includes(query);
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  // filter() already returned a new array, so sorting here won't mutate state
  switch (sort) {
    case "price-asc":
      return result.sort((a, b) => a.price - b.price);
    case "price-desc":
      return result.sort((a, b) => b.price - a.price);
    case "rating-desc":
      return result.sort((a, b) => b.rating.rate - a.rating.rate);
    default:
      return result;
  }
}
