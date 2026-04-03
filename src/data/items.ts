export interface Item {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: string;
  image: string;
  location: string;
  postedAt: string;
  views: number;
  description: string;
  seller: {
    name: string;
    memberSince: string;
  };
}

export const items: Item[] = [
  {
    id: "1",
    title: "Toyota Corolla 2019 GLI Auto",
    price: 4250000,
    currency: "PKR",
    category: "cars",
    image: "https://images.unsplash.com/photo-1621993202323-eb4ed9bb0c6e?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-04-01T10:00:00Z",
    views: 234,
    description: "Well maintained Toyota Corolla 2019 GLI Automatic. First owner, genuine condition. All documents clear. Islamabad registered. New tires, battery replaced recently.",
    seller: { name: "Ahmed Khan", memberSince: "2024" }
  },
  {
    id: "2",
    title: "Honda Civic 2020 Oriel 1.8",
    price: 5800000,
    currency: "PKR",
    category: "cars",
    image: "https://images.unsplash.com/photo-1606611013016-969c19ba27a0?w=400&h=300&fit=crop",
    location: "Hunza",
    postedAt: "2026-04-02T14:30:00Z",
    views: 189,
    description: "Honda Civic 2020 Oriel 1.8 i-VTEC. Pearl white color, sunroof, cruise control. Company maintained with all service records available.",
    seller: { name: "Ali Raza", memberSince: "2023" }
  },
  {
    id: "3",
    title: "Honda CD 70 2023 New Condition",
    price: 135000,
    currency: "PKR",
    category: "bikes",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop",
    location: "Skardu",
    postedAt: "2026-04-02T08:00:00Z",
    views: 156,
    description: "Honda CD 70 model 2023 in brand new condition. Only 2000 km driven. Complete documents available. Genuine parts, no accident history.",
    seller: { name: "Hussain Ali", memberSince: "2025" }
  },
  {
    id: "4",
    title: "Yamaha YBR 125G 2022",
    price: 280000,
    currency: "PKR",
    category: "bikes",
    image: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-03-30T12:00:00Z",
    views: 312,
    description: "Yamaha YBR 125G 2022 model. Black color, well maintained. Guard and carrier included. First owner selling due to upgrade.",
    seller: { name: "Karim Shah", memberSince: "2024" }
  },
  {
    id: "5",
    title: "MacBook Pro M2 2023 16GB 512GB",
    price: 420000,
    currency: "PKR",
    category: "laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-04-01T16:00:00Z",
    views: 445,
    description: "Apple MacBook Pro M2 chip, 2023. 16GB RAM, 512GB SSD. Space Gray. Battery health 95%. Comes with original charger and box. No scratches.",
    seller: { name: "Zain Abbas", memberSince: "2023" }
  },
  {
    id: "6",
    title: "Dell Inspiron 15 i5 11th Gen",
    price: 95000,
    currency: "PKR",
    category: "laptops",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop",
    location: "Hunza",
    postedAt: "2026-03-28T09:00:00Z",
    views: 178,
    description: "Dell Inspiron 15 with Intel Core i5 11th Generation. 8GB RAM, 256GB SSD. 15.6 inch Full HD display. Windows 11 genuine.",
    seller: { name: "Faisal Nawaz", memberSince: "2024" }
  },
  {
    id: "7",
    title: "iPhone 15 Pro Max 256GB",
    price: 480000,
    currency: "PKR",
    category: "mobiles",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-04-02T11:00:00Z",
    views: 567,
    description: "iPhone 15 Pro Max 256GB Natural Titanium. PTA approved. Battery health 98%. Complete box with all accessories. Under Apple warranty.",
    seller: { name: "Bilal Ahmed", memberSince: "2023" }
  },
  {
    id: "8",
    title: "Samsung Galaxy S24 Ultra 512GB",
    price: 350000,
    currency: "PKR",
    category: "mobiles",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=300&fit=crop",
    location: "Skardu",
    postedAt: "2026-04-01T13:00:00Z",
    views: 289,
    description: "Samsung Galaxy S24 Ultra 512GB Titanium Black. Complete box, original charger, S-Pen. Screen protector and case included.",
    seller: { name: "Omar Farooq", memberSince: "2024" }
  },
  {
    id: "9",
    title: "5 Marla House Double Storey",
    price: 8500000,
    currency: "PKR",
    category: "home",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-03-25T10:00:00Z",
    views: 890,
    description: "5 Marla double storey house in prime location Gilgit city. 4 bedrooms, 3 bathrooms, drawing room, kitchen, garage. All utilities available.",
    seller: { name: "Rehman Properties", memberSince: "2022" }
  },
  {
    id: "10",
    title: "10 Marla Plot in Jutial",
    price: 12000000,
    currency: "PKR",
    category: "plot",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-03-29T15:00:00Z",
    views: 432,
    description: "10 Marla residential plot in Jutial, Gilgit. Prime location near main road. All documents clear. Water and electricity available nearby.",
    seller: { name: "GB Real Estate", memberSince: "2021" }
  },
  {
    id: "11",
    title: "Office Chair Ergonomic High Back",
    price: 18000,
    currency: "PKR",
    category: "furniture",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-04-02T09:30:00Z",
    views: 67,
    description: "Brand new ergonomic office chair with lumbar support. High back design, adjustable height and armrests. Black mesh material.",
    seller: { name: "Furniture Hub", memberSince: "2024" }
  },
  {
    id: "12",
    title: "Premium Gilgiti Dry Apricots 5kg",
    price: 3500,
    currency: "PKR",
    category: "dry-fruit",
    image: "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?w=400&h=300&fit=crop",
    location: "Hunza",
    postedAt: "2026-04-01T07:00:00Z",
    views: 234,
    description: "Fresh organic dry apricots from Hunza Valley. 5kg pack. Premium quality, naturally dried. Rich in vitamins and minerals. Delivery available across Pakistan.",
    seller: { name: "Hunza Dry Fruits", memberSince: "2023" }
  },
  {
    id: "13",
    title: "Persian Cat Kitten 3 Months",
    price: 15000,
    currency: "PKR",
    category: "pets",
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-03-31T14:00:00Z",
    views: 345,
    description: "Beautiful Persian cat kitten, 3 months old. White color, trained. Vaccinated with health certificate. Very friendly and playful.",
    seller: { name: "Pet World GB", memberSince: "2024" }
  },
  {
    id: "14",
    title: "Haier Inverter AC 1.5 Ton",
    price: 85000,
    currency: "PKR",
    category: "appliances",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-03-27T11:00:00Z",
    views: 198,
    description: "Haier Inverter Split AC 1.5 ton. Energy efficient, used only one season. Comes with remote and wall bracket. Installation can be arranged.",
    seller: { name: "Cool Electronics", memberSince: "2023" }
  },
  {
    id: "15",
    title: "Medical Books MBBS Complete Set",
    price: 12000,
    currency: "PKR",
    category: "books",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-03-26T16:00:00Z",
    views: 89,
    description: "Complete set of MBBS medical textbooks. Includes anatomy, physiology, biochemistry, pathology. Good condition, some highlighting.",
    seller: { name: "Student Hub", memberSince: "2025" }
  },
  {
    id: "16",
    title: "Suzuki Mehran VXR 2018",
    price: 1350000,
    currency: "PKR",
    category: "cars",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
    location: "Chilas",
    postedAt: "2026-04-02T06:00:00Z",
    views: 267,
    description: "Suzuki Mehran VXR 2018. White color, CNG fitted. Perfect for daily commute. New battery and tires. All papers clear.",
    seller: { name: "Waqar Motors", memberSince: "2022" }
  },
  {
    id: "17",
    title: "Men's Winter Jacket Imported",
    price: 4500,
    currency: "PKR",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-03-30T10:00:00Z",
    views: 123,
    description: "Imported winter jacket for men. High quality material, waterproof. Available in multiple sizes (M, L, XL). Navy blue color.",
    seller: { name: "Fashion Corner GB", memberSince: "2024" }
  },
  {
    id: "18",
    title: "Office Desk Wooden Large",
    price: 25000,
    currency: "PKR",
    category: "office",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop",
    location: "Gilgit",
    postedAt: "2026-04-01T08:00:00Z",
    views: 56,
    description: "Wooden office desk, large size 5x3 feet. Durable construction with drawers on both sides. Perfect for home office or commercial use.",
    seller: { name: "Office Solutions", memberSince: "2023" }
  },
];

export function formatPrice(price: number): string {
  return `PKR ${price.toLocaleString()}`;
}

export function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

export function createSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
