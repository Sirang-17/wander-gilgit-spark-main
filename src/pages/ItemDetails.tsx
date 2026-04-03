import { useParams, Link } from "react-router-dom";
import { items, formatPrice, timeAgo } from "@/data/items";
import { categories } from "@/data/categories";
import { ArrowLeft, MapPin, Eye, Calendar, User, ChevronRight } from "lucide-react";

const ItemDetails = () => {
  const { id } = useParams<{ id: string }>();
  const item = items.find((i) => i.id === id);

  if (!item) {
    return (
      <div className="pt-[120px] pb-16 max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-xl font-bold text-foreground mb-4">Item not found</h1>
        <Link to="/items" className="text-primary hover:underline text-sm">
          ← Back to items
        </Link>
      </div>
    );
  }

  const cat = categories.find((c) => c.slug === item.category);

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
            <Link to={`/items/${cat.slug}`} className="hover:text-primary">{cat.name}</Link>
          </>
        )}
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground truncate max-w-[200px]">{item.title}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Image */}
        <div className="flex-1">
          <div className="aspect-[4/3] rounded-lg overflow-hidden bg-muted">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Details sidebar */}
        <div className="lg:w-80 shrink-0 space-y-4">
          {/* Price card */}
          <div className="bg-card border border-border rounded-lg p-5">
            <p className="text-2xl font-bold text-foreground">{formatPrice(item.price)}</p>
            <h1 className="text-base font-medium text-foreground mt-2">{item.title}</h1>
            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {item.location}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {timeAgo(item.postedAt)}
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {item.views}
              </div>
            </div>
          </div>

          {/* Seller card */}
          <div className="bg-card border border-border rounded-lg p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Seller Info</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{item.seller.name}</p>
                <p className="text-xs text-muted-foreground">Member since {item.seller.memberSince}</p>
              </div>
            </div>
            <button className="w-full mt-4 bg-accent text-accent-foreground text-sm font-medium py-2.5 rounded-lg hover:opacity-90 transition-opacity">
              Chat with Seller
            </button>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-6 bg-card border border-border rounded-lg p-5">
        <h2 className="text-sm font-semibold text-foreground mb-3">Description</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
};

export default ItemDetails;
