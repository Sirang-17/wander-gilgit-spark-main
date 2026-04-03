

## What gilgit.app Actually Is

After inspecting the live site, **gilgit.app is a classifieds/marketplace platform** (similar to OLX or Craigslist) where users can buy and sell items like cars, bikes, laptops, mobiles, furniture, etc. It is **not** a tourism website.

The current project is a tourism site showcasing Gilgit-Baltistan destinations — a completely different concept. To clone gilgit.app, the entire app needs to be rebuilt from scratch.

## Key Features of gilgit.app

1. **Top navbar**: Logo ("GilgitApp" with green "g" icon), search bar ("I'm looking for"), country dropdown ("Pakistan"), Login button, "Sell Now" button
2. **Category bar**: Horizontal icon row — Cars, Bikes, Laptops, Mobiles, Home, Office, Shop, Plot, Appliances, Furniture, Books, Pets, Fashion, Dry Fruit, GA Store, Others
3. **Home page**: Left sidebar "Buyer Requests" panel + banner carousel on the right, then "Most Recent Items" grid (4 columns), then "Popular In [Category]" sections
4. **Item cards**: Image, title (truncated), price in PKR, location + time ago + view count
5. **Category listing page** (`/items/:category`): Breadcrumb, left sidebar with filters (e.g. Manufacturer radio buttons), item count, sort dropdown, 4-column grid of item cards
6. **Item detail page** (`/details/:slug/:id`): Large image, title, price, seller info, description
7. **Footer**: Minimal with category links and app download links
8. **Color scheme**: White background, blue accent (#4285F4-ish for the "g" logo and links), clean and minimal

## Plan

### 1. Replace design system and fonts
- Remove Playfair Display / Inter serif styling
- Use a clean sans-serif (system or Inter) for everything
- Update CSS variables: white background, blue primary (#4285F4), light gray borders
- Remove hero-overlay, card-shadow utilities

### 2. Create marketplace data structure
- Replace `src/data/places.ts` with `src/data/items.ts` and `src/data/categories.ts`
- Categories: Cars, Bikes, Laptops, Mobiles, Home, Office, Shop, Plot, Appliances, Furniture, Books, Pets, Fashion, Dry Fruit, GA Store, Others (with icons)
- Items: id, title, price, currency (PKR), category, image, location, postedAt, views, description, seller info
- Populate with 15-20 sample items across categories

### 3. Rebuild Navbar
- Left: green "g" logo + "GilgitApp" text
- Center: search input with magnifying glass icon + country dropdown
- Right: monitor icon, "Login" text link, blue "Sell Now" button
- Below navbar: horizontal scrollable category bar with icons and labels

### 4. Rebuild Home page
- Two-column top section: "Buyer Requests" card (left), banner image carousel (right)
- "Most Recent Items" section: heading + "View all" link, 4-column grid of item cards
- "Popular In Cars/Bikes/Plots/Mobiles" sections with item cards

### 5. Create ItemCard component
- Image thumbnail (aspect ratio ~4:3)
- Title (truncated with ellipsis)
- Bold price in PKR format
- Location pin icon + city, time ago, view count with eye icon

### 6. Create Category listing page (`/items/:category`)
- Breadcrumb: Home > Items > category
- Left sidebar: filter options (radio buttons for sub-filters)
- Right content: item count, sort dropdown, 4-column item grid

### 7. Create Item detail page (`/details/:slug/:id`)
- Large product image
- Title, price, location, posted date
- Description text
- Seller info card

### 8. Update routing
- `/` — Home (marketplace)
- `/items` — All items
- `/items/:category` — Category listing
- `/details/:slug/:id` — Item detail

### 9. Update Footer
- Simple footer with category links, copyright

### 10. Remove old tourism components
- Delete HeroSection, PlaceCard, PlaceDetails, CategoryFilter, SearchBar, places data
- Delete tourism-related images from assets

## Technical Details

- All data is local/static JSON (no backend, matching original requirement)
- Generate sample item images using the image generation tool
- Category icons will use lucide-react icons mapped to each category
- Price formatting: `PKR X,XXX.00` with locale formatting
- Time ago display: use a simple relative time utility
- Responsive: 4-col grid on desktop, 2-col on tablet, 1-col on mobile

