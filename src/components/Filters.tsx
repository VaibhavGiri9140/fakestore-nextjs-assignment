import type { SortOption } from "@/types";
import { capitalize } from "@/utils/format";

interface Props {
  search: string;
  category: string;
  sort: SortOption;
  categories: string[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
  onReset: () => void;
}

export default function Filters(props: Props) {
  const { search, category, sort, categories } = props;

  return (
    <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
      <div className="field field--grow">
        <label htmlFor="search">Search by title</label>
        <input
          id="search"
          type="search"
          placeholder="e.g. backpack"
          value={search}
          onChange={(e) => props.onSearchChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select id="category" value={category} onChange={(e) => props.onCategoryChange(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {capitalize(c)}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" value={sort} onChange={(e) => props.onSortChange(e.target.value as SortOption)}>
          <option value="default">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating-desc">Rating: highest first</option>
        </select>
      </div>

      <button type="button" className="btn btn--secondary" onClick={props.onReset}>
        Reset
      </button>
    </form>
  );
}
