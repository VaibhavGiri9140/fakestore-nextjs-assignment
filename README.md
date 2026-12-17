# FakeStore – Next.js take-home

A small storefront built with **Next.js (App Router) + TypeScript** using the [Fake Store API](https://fakestoreapi.com/docs).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Optional: set `NEXT_PUBLIC_API_URL` to point at a different API (defaults to `https://fakestoreapi.com`).

Demo login: `mor_2314` / `83r5^_`

## Features (mapped to the task list)

| Requirement | Where |
|---|---|
| Next.js project, clean structure | `src/app`, `components`, `services`, `utils`, `context`, `types` |
| Reusable API helper | `src/services/api.ts` (`apiFetch`, `ApiError`) |
| Login page | `src/app/login/page.tsx`, `services/authService.ts`, `context/AuthContext.tsx` (token kept in `localStorage`) |
| Product listing, responsive grid, loading/error states | `components/ProductList.tsx`, `ProductCard.tsx`, `Spinner.tsx`, `ErrorMessage.tsx` |
| Product details page (`/products/[id]`) | `app/products/[id]/page.tsx`, `components/ProductDetails.tsx` |
| Search by title, category filter, price + rating sort, all combined | `components/Filters.tsx`, `utils/filterProducts.ts` |
| Navbar, empty states, button/form feedback | `components/Navbar.tsx`, `EmptyState.tsx`, `globals.css` |
| Accessibility | labelled inputs, alt text, skip link, visible focus rings, `aria-live` result count, `role="alert"` errors, keyboard-operable everywhere, contrast-checked colours |

## Design notes

- **Filtering happens on the client.** The API returns all 20 products in one call, so search, category and sort are applied in memory by one pure function (`filterAndSortProducts`) wrapped in `useMemo`. That is what makes the three controls work together.
- **Single place for HTTP.** Components never call `fetch` directly; they use the services, which use `apiFetch`. Network failures, non-2xx responses and the API's "empty body for unknown id" quirk are all turned into readable errors there.
- **Auth** is intentionally simple: the API only returns a token, so it is stored and used to switch the navbar between *Log in* / *Log out*. Pages are public.
- Plain CSS (`globals.css`) with CSS variables, no UI library, to keep the code easy to follow.
