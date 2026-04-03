import { Link } from "react-router-dom";
import { MapPin, Eye } from "lucide-react";
import { Item, formatPrice, timeAgo, createSlug } from "@/data/items";

interface ItemCardProps {
  item: Item;
}

const ItemCard = ({ item }: ItemCardProps) => {
  return (
    <Link
      to={`/details/${createSlug(item.title)}/${item.id}`}
      className="block bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium text-foreground truncate">{item.title}</h3>
        <p className="text-base font-bold text-foreground mt-1">{formatPrice(item.price)}</p>
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{item.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{timeAgo(item.postedAt)}</span>
            <div className="flex items-center gap-0.5">
              <Eye className="h-3 w-3" />
              <span>{item.views}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;
