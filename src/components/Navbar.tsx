import { Link, useNavigate } from "react-router-dom";
import { Search, Sun, Moon, Menu, X, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useTheme } from "@/hooks/use-theme";
import CategoryBar from "./CategoryBar";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Modern Dropdown State
  const [isOpen, setIsOpen] = useState(false);
  const [country, setCountry] = useState("Pakistan");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const countries = ["Pakistan", "United States", "United Kingdom", "Canada", "Germany", "France", "UAE", "Australia"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/items?search=${encodeURIComponent(query.trim())}`);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-14 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-lg">g</span>
            </div>
            <span className="text-foreground font-semibold text-lg hidden sm:inline">GilgitApp</span>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="I'm looking for..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
            </div>
          </form>

          {/* Modern Country Dropdown */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 text-sm text-muted-foreground border border-border rounded-lg px-3 py-2 bg-background hover:bg-accent/50 transition-all min-w-[130px] justify-between"
            >
              <div className="flex items-center gap-2">
                <svg 
                  xmlns="http://w3.org" 
                  width="14" height="14" fill="#ef4444" 
                  viewBox="0 0 16 16"
                  className="shrink-0"
                >
                  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
                </svg>
                <span className="truncate">{country}</span>
              </div>
              <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Scrollable List */}
            {isOpen && (
              <div className="absolute top-full left-0 mt-1 w-full bg-card border border-border rounded-lg shadow-xl z-[60] overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                <div className="max-h-48 overflow-y-auto py-1 custom-scrollbar">
                  {countries.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCountry(c);
                        setIsOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors text-foreground"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right actions */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <Link to="#" className="text-sm font-medium text-foreground hover:text-primary">
              Login
            </Link>
            <Link
              to="#"
              className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
            >
              Sell Now
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="sm:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="sm:hidden pb-4 flex flex-col gap-3 border-t border-border pt-3">
            <Link to="#" className="text-sm font-medium text-foreground px-2 py-1">Login</Link>
            <Link to="#" className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg text-center">
              Sell Now
            </Link>
          </div>
        )}
      </div>

      <CategoryBar />
    </header>
  );
};

export default Navbar;