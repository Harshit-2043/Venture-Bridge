import { notFound } from "next/navigation";
import { CATEGORY_ORDER, CATEGORIES, getCategory } from "@/lib/services";
import CategoryHero from "@/components/category/CategoryHero";
import ServiceGrid from "@/components/category/ServiceGrid";

export function generateStaticParams() {
  return CATEGORY_ORDER.map((category) => ({ category }));
}

export function generateMetadata({ params }) {
  const category = getCategory(params.category);
  if (!category) return {};
  return {
    title: category.fullLabel,
    description: category.description,
  };
}

export default function CategoryPage({ params }) {
  const category = getCategory(params.category);
  if (!category) notFound();

  return (
    <>
      <CategoryHero category={category} />
      <ServiceGrid category={category} />
    </>
  );
}
