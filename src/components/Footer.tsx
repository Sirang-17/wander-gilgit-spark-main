import { Link } from "react-router-dom";
import { ChevronDown, Facebook, Twitter, Instagram, Linkedin, DollarSign, ArrowRight } from "lucide-react";
import { useState } from "react";
import { categories } from "@/data/categories";

const cities = ["Karachi", "Lahore", "Multan", "Quetta", "Rawalpindi", "Faisalabad", "Peshawar", "Gilgit"];

const cityCategories = ["Cars", "Bikes", "Laptops", "Mobiles", "Fashion"];

const gilgitAppLinks = [
  { label: "About GilgitApp", to: "#" },
  { label: "Contact Us", to: "#" },
  { label: "Blog", to: "#" },
  { label: "FAQs", to: "#" },
  { label: "GilgitApp Policies", to: "#" },
  { label: "Terms of Use", to: "#" },
];

const topCategories = [
  "Cars", "Bikes", "Laptops", "Mobiles", "Home", "Office", "Shop", "Plot",
];

const trendingCategories = [
  "Appliances", "Furniture", "Books", "Pets", "Fashion", "Dry Fruit", "GA Store", "Others",
];

interface AccordionSectionProps {
  title: string;
  children: React.ReactNode;
}

const AccordionSection = ({ title, children }: AccordionSectionProps) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[hsl(220,15%,20%)]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-sm font-semibold text-white">{title}</span>
        <ChevronDown
          className={`h-5 w-5 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-4 space-y-2">
          {children}
        </div>
      )}
    </div>
  );
};

const Footer = () => (
  <footer className="mt-8">
    {/* CTA Buttons */}
    <div className="flex items-center justify-center gap-4 py-8 bg-background">
      <Link
        to="#"
        className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium text-sm hover:opacity-90 transition-opacity"
      >
        <DollarSign className="h-4 w-4" />
        Sell your item
      </Link>
      <Link
        to="/items"
        className="flex items-center gap-2 border border-border text-foreground px-8 py-3 rounded-full font-medium text-sm hover:bg-muted transition-colors"
      >
        More items
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>

    {/* Dark footer area */}
    <div className="bg-[hsl(222,47%,11%)] text-gray-300">
      {/* Category by City accordions */}
      {cityCategories.map((cat) => (
        <AccordionSection key={cat} title={`${cat} by City`}>
          {cities.map((city) => (
            <Link
              key={city}
              to={`/items/${cat.toLowerCase()}`}
              className="block text-sm text-gray-400 hover:text-white py-0.5"
            >
              {cat} In {city}
            </Link>
          ))}
        </AccordionSection>
      ))}

      {/* GilgitApp */}
      <AccordionSection title="GilgitApp">
        {gilgitAppLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className="block text-sm text-gray-400 hover:text-white py-0.5"
          >
            {link.label}
          </Link>
        ))}
      </AccordionSection>

      {/* Top Categories */}
      <AccordionSection title="Top Categories">
        {topCategories.map((cat) => {
          const found = categories.find((c) => c.name === cat);
          return (
            <Link
              key={cat}
              to={found ? `/items/${found.slug}` : "/items"}
              className="block text-sm text-gray-400 hover:text-white py-0.5"
            >
              {cat}
            </Link>
          );
        })}
      </AccordionSection>

      {/* Trending Categories */}
      <AccordionSection title="Trending Categories">
        {trendingCategories.map((cat) => {
          const found = categories.find((c) => c.name === cat);
          return (
            <Link
              key={cat}
              to={found ? `/items/${found.slug}` : "/items"}
              className="block text-sm text-gray-400 hover:text-white py-0.5"
            >
              {cat}
            </Link>
          );
        })}
      </AccordionSection>

      {/* Follow us */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-[hsl(220,15%,20%)]">
        <span className="text-sm font-semibold text-white">Follow us</span>
        <div className="flex items-center gap-3">
          <a href="#" className="w-9 h-9 rounded-full bg-[hsl(220,70%,50%)] flex items-center justify-center hover:opacity-80 transition-opacity">
            <Facebook className="h-4 w-4 text-white" />
          </a>
          <a href="#" className="w-9 h-9 rounded-full bg-[hsl(200,80%,55%)] flex items-center justify-center hover:opacity-80 transition-opacity">
            <Twitter className="h-4 w-4 text-white" />
          </a>
          <a href="#" className="w-9 h-9 rounded-full bg-gradient-to-br from-[hsl(45,100%,55%)] via-[hsl(340,80%,55%)] to-[hsl(280,70%,55%)] flex items-center justify-center hover:opacity-80 transition-opacity">
            <Instagram className="h-4 w-4 text-white" />
          </a>
          <a href="#" className="w-9 h-9 rounded-full bg-[hsl(210,70%,45%)] flex items-center justify-center hover:opacity-80 transition-opacity">
            <Linkedin className="h-4 w-4 text-white" />
          </a>
        </div>
      </div>

      {/* Download our app */}
      <div className="py-6 text-center">
        <p className="text-xs font-semibold tracking-widest text-gray-400 mb-4">
          DOWNLOAD OUR APP
        </p>
        <div className="flex items-center justify-center gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-[hsl(220,15%,18%)] border border-[hsl(220,15%,25%)] rounded-lg px-4 py-2 hover:opacity-80 transition-opacity"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white fill-current">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] text-gray-400 leading-none">Download on the</div>
              <div className="text-sm font-semibold text-white leading-tight">App Store</div>
            </div>
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-[hsl(220,15%,18%)] border border-[hsl(220,15%,25%)] rounded-lg px-4 py-2 hover:opacity-80 transition-opacity"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white fill-current">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.38l2.5 1.45a1 1 0 010 1.746l-2.5 1.45-2.63-2.63 2.63-2.016zM5.864 2.658L16.8 8.99l-2.302 2.302-8.635-8.635z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] text-gray-400 leading-none">Android App on</div>
              <div className="text-sm font-semibold text-white leading-tight">Google Play</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
