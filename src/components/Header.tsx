import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { AuthDialog } from "@/components/AuthDialog";
import { ProfileDropdown } from "@/components/ProfileDropdown";
import { useWishlist } from "@/contexts/WishlistContext";

const navItems = [
  { label: "MEN", href: "#men" },
  { label: "WOMEN", href: "#women" },
  { label: "KIDS", href: "#kids" },
  { label: "HOME & LIVING", href: "#home" },
  { label: "BEAUTY", href: "#beauty" },
  { label: "STUDIO", href: "#studio", isNew: true },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const { wishlistCount } = useWishlist();

  return (
    <>
      <header className="sticky top-0 z-50 bg-background shadow-header">
        <div className="container flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <a href="/" className="flex-shrink-0">
              <span className="text-2xl font-bold text-primary">MYNTRA</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="relative text-sm font-semibold text-foreground hover:text-primary transition-colors py-5 border-b-4 border-transparent hover:border-primary"
                >
                  {item.label}
                  {item.isNew && (
                    <span className="absolute -top-1 -right-3 text-[10px] font-bold text-myntra-orange">
                      NEW
                    </span>
                  )}
                </a>
              ))}
            </nav>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for products, brands and more"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-secondary border-none h-10 text-sm"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <ProfileDropdown onLoginClick={() => setAuthDialogOpen(true)} />
            
            <button className="flex flex-col items-center justify-center p-2 hover:bg-secondary rounded-sm transition-colors relative">
              <Heart className="h-5 w-5" />
              <span className="text-xs font-medium mt-1 hidden sm:block">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button className="flex flex-col items-center justify-center p-2 hover:bg-secondary rounded-sm transition-colors relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="text-xs font-medium mt-1 hidden sm:block">Bag</span>
              <span className="absolute top-1 right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                3
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 hover:bg-secondary rounded-sm transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-4 pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for products, brands and more"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary border-none h-10 text-sm"
            />
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t bg-background animate-slide-in">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center justify-between px-4 py-3 text-sm font-semibold hover:bg-secondary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
                {item.isNew && (
                  <span className="text-[10px] font-bold text-myntra-orange">NEW</span>
                )}
              </a>
            ))}
          </nav>
        )}
      </header>

      <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
    </>
  );
};
