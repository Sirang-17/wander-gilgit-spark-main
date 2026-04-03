import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ItemCard from "@/components/ItemCard";
import { items } from "@/data/items";
import { categories } from "@/data/categories";

const Index = () => {
  const recentItems = items.slice(0, 8);

  const popularCategories = ["cars", "bikes", "mobiles", "laptops"];

  return (
    <div className="pt-[120px]">
      {/* Banner area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Buyer Requests sidebar */}
          <div className="hidden lg:block w-64 shrink-0">
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="text-sm font-semibold text-foreground mb-3">Buyer Requests</h3>
              <div className="space-y-3">
                {["Looking for Honda City 2020", "Need MacBook Air M1", "Want 10 Marla plot Jutial"].map((req, i) => (
                  <div key={i} className="text-xs text-muted-foreground border-b border-border pb-2 last:border-0">
                    {req}
                  </div>
                ))}
              </div>
              <button className="text-xs text-primary font-medium mt-3 hover:underline">View all requests</button>
            </div>
          </div>

          {/* Banner */}
          <div className="flex-1 bg-accent/10 rounded-lg overflow-hidden relative min-h-[180px] flex items-center justify-center">
            <div className="text-center px-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Buy & Sell in Gilgit-Baltistan
              </h2>
              <p className="text-muted-foreground text-sm">
                The largest marketplace for Gilgit, Hunza, Skardu & all of GB
              </p>
              <Link
                to="/items/cars"
                className="inline-flex items-center gap-1 mt-4 bg-primary text-primary-foreground text-sm font-medium px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
              >
                Start Browsing <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Most Recent Items */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Most Recent Items</h2>
          <Link to="/items" className="flex items-center gap-1 text-sm text-primary hover:underline">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {recentItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Popular in categories */}
      {popularCategories.map((catSlug) => {
        const catItems = items.filter((i) => i.category === catSlug);
        const cat = categories.find((c) => c.slug === catSlug);
        if (catItems.length === 0 || !cat) return null;
        return (
          <section key={catSlug} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Popular in {cat.name}</h2>
              <Link to={`/items/${catSlug}`} className="flex items-center gap-1 text-sm text-primary hover:underline">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {catItems.slice(0, 4).map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default Index;
