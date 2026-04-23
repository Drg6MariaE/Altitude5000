import { CategoryCard } from "../components/cards/CategoryCard";
import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";
import { categories } from "../data/mockStore";
import "../styles/CategoriesPage.css";

export const CategoriesPage = () => {
  return (
    <Container>
      <SectionHeader
        title="Categories"
        subtitle="Browse by collection."
      />
      <div className="grid categories-grid">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </Container>
  );
};
