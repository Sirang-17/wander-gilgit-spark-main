import { useState, useMemo } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import ItemCard from "@/components/ItemCard";
import { items } from "@/data/items";
import { categories } from "@/data/categories";
import { Search, ChevronRight } from "lucide-react";

const Items = () => {
  const { category } = useParams<{ category?: string }>();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState("newest");

  const cat = categories.find((c) => c.slug === category);

  const filtered = useMemo(() => {
    let result = items;

    if (category && category !== "all") {
      result = result.filter((i) => i.category === category);
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.location.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      );
    }

    if (sort === "newest") {
      result = [...result].sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
    } else if (sort === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, search, sort]);

  // Subcategory filters for sidebar
  const subFilters = useMemo(() => {
    if (!category) return [];
    const catItems = items.filter((i) => i.category === category);
    const locations = [...new Set(catItems.map((i) => i.location))];
    return locations;
  }, [category]);

  return (
    <div className="pt-[120px] pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/items" className="hover:text-primary">Items</Link>
        {cat && (
          <>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">{cat.name}</span>
          </>
        )}
      </div>

      <div className="flex gap-6">
        {/* Sidebar filters */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Filters</h3>

            {/* Search within */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 rounded-md bg-background border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            {/* Location filters */}
            {subFilters.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-foreground mb-2">Location</h4>
                <div className="space-y-1.5">
                  {subFilters.map((loc) => (
                    <label key={loc} className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                      <input type="checkbox" className="rounded border-border" />
                      {loc}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Category list */}
            <div className="mt-4">
              <h4 className="text-xs font-semibold text-foreground mb-2">Categories</h4>
              <div className="space-y-1">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    to={`/items/${c.slug}`}
                    className={`block text-xs py-1 px-2 rounded hover:bg-muted transition-colors ${
                      category === c.slug ? "text-primary font-medium bg-muted" : "text-muted-foreground"
                    }`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              {filtered.length} item{filtered.length !== 1 ? "s" : ""} found
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm border border-border rounded-lg px-3 py-2 bg-card text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Mobile search */}
          <div className="lg:hidden mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search items..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No items found.</p>
              <button
                onClick={() => setSearch("")}
                className="mt-2 text-sm text-primary hover:underline"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Items;
