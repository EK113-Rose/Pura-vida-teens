import Link from "next/link";
import Icon from "@/components/Icon";
import { background } from "@/lib/asset";
import type { Category } from "@/lib/content";

// A service card: a strip of our photo on top, then the name, price and a link.
export default function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="category-card">
      <div
        className={`category-card__photo photo-strip--${category.background}`}
        style={{ backgroundImage: `url(${background(category.background)})` }}
      >
        <span className="category-card__icon">
          <Icon name={category.icon} size={26} />
        </span>
      </div>
      <div className="category-card__body">
        <div className="category-card__top">
          <h3 className="category-card__name">{category.name}</h3>
          <span className="price-tag">{category.price}</span>
        </div>
        <p>{category.about}</p>
        <Link className="text-link" href={`/categories/${category.id}/`}>
          See who can help <Icon name="arrow" size={16} />
        </Link>
      </div>
    </article>
  );
}
