import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { capitalize, formatPrice } from "@/utils/format";
import StarRating from "./StarRating";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <Link href={`/products/${product.id}`} className="card__link">
        <div className="card__image">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 1024px) 33vw, 25vw"
            style={{ objectFit: "contain" }}
          />
        </div>
        <div className="card__body">
          <span className="badge">{capitalize(product.category)}</span>
          <h2 className="card__title">{product.title}</h2>
          <StarRating rate={product.rating.rate} count={product.rating.count} />
          <p className="card__price">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}
