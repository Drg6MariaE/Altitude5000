import type { Category } from "../../types/store";
import { Button } from "../ui/Button";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <article className="card" style={{ padding: "1rem", display: "grid", gap: "0.8rem" }}>
      <div style={{ height: "120px", borderRadius: "0.8rem", overflow: "hidden", background: "#212427" }}>
        <img
          src={category.image}
          alt={category.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <h3 style={{ margin: 0 }}>{category.title}</h3>
      <p className="text-muted" style={{ margin: 0 }}>
        {category.description}
      </p>
      <Button variant="secondary">Explore</Button>
    </article>
  );
};
