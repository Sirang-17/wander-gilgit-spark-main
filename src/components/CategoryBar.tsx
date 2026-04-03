import { Link } from "react-router-dom";
import { categories } from "@/data/categories";
import {
  Car, Bike, Laptop, Smartphone, Home, Briefcase, Store, Map,
  Refrigerator, Armchair, BookOpen, PawPrint, Shirt, Apple, ShoppingBag, Grid3X3
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  car: Car,
  bike: Bike,
  laptop: Laptop,
  smartphone: Smartphone,
  home: Home,
  briefcase: Briefcase,
  store: Store,
  map: Map,
  refrigerator: Refrigerator,
  armchair: Armchair,
  "book-open": BookOpen,
  "paw-print": PawPrint,
  shirt: Shirt,
  apple: Apple,
  "shopping-bag": ShoppingBag,
  "grid-3x3": Grid3X3,
};

const CategoryBar = () => {
  return (
    <div className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Grid3X3;
            return (
              <Link
                key={cat.id}
                to={`/items/${cat.slug}`}
                className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors shrink-0 min-w-[64px]"
              >
                <Icon className="h-5 w-5 text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground whitespace-nowrap">{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryBar;
