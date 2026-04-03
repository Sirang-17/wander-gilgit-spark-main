export interface Category {
  id: string;
  name: string;
  icon: string; // lucide icon name
  slug: string;
}

export const categories: Category[] = [
  { id: "cars", name: "Cars", icon: "car", slug: "cars" },
  { id: "bikes", name: "Bikes", icon: "bike", slug: "bikes" },
  { id: "laptops", name: "Laptops", icon: "laptop", slug: "laptops" },
  { id: "mobiles", name: "Mobiles", icon: "smartphone", slug: "mobiles" },
  { id: "home", name: "Home", icon: "home", slug: "home" },
  { id: "office", name: "Office", icon: "briefcase", slug: "office" },
  { id: "shop", name: "Shop", icon: "store", slug: "shop" },
  { id: "plot", name: "Plot", icon: "map", slug: "plot" },
  { id: "appliances", name: "Appliances", icon: "refrigerator", slug: "appliances" },
  { id: "furniture", name: "Furniture", icon: "armchair", slug: "furniture" },
  { id: "books", name: "Books", icon: "book-open", slug: "books" },
  { id: "pets", name: "Pets", icon: "paw-print", slug: "pets" },
  { id: "fashion", name: "Fashion", icon: "shirt", slug: "fashion" },
  { id: "dry-fruit", name: "Dry Fruit", icon: "apple", slug: "dry-fruit" },
  { id: "ga-store", name: "GA Store", icon: "shopping-bag", slug: "ga-store" },
  { id: "others", name: "Others", icon: "grid-3x3", slug: "others" },
];
