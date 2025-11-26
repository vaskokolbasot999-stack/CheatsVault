import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Search, Menu, X, User, Shield, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import CartDrawer from "@/components/cart/CartDrawer";
import AuthDialog from "@/components/auth/AuthDialog";
import { useAuth } from "@/contexts/AuthContext";

const games = [
  {
    name: "CS2",
    categories: ["Accounts", "Cheats", "Giftcards"],
  },
  {
    name: "Fortnite",
    categories: ["Accounts", "Cheats", "Giftcards"],
  },
  {
    name: "Valorant",
    categories: ["Accounts", "Cheats", "Giftcards"],
  },
  {
    name: "GTA V / FiveM",
    categories: ["Accounts", "Cheats", "Giftcards"],
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center space-x-2">
              <img src="https://i.imgur.com/R2Lb1WM.png" alt="CheatsVault Store" className="h-12 w-auto" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">
                  CheatsVault Store
                </span>
                <span className="text-xs text-orange-500 font-medium">
                  Premium Cheats Marketplace
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <NavigationMenu className="hidden lg:flex">
              <NavigationMenuList>
                {games.map((game) => (
                  <NavigationMenuItem key={game.name}>
                    <NavigationMenuTrigger className="bg-transparent hover:bg-muted">
                      {game.name}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid w-[200px] gap-1 p-4">
                        {game.categories.map((category) => (
                          <NavigationMenuLink key={category} asChild>
                            <Link
                              to={`/products?game=${encodeURIComponent(game.name)}&type=${encodeURIComponent(category)}`}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">
                                {category}
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
            
            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="hidden lg:flex gap-1">
                  Services
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[280px]">
                <DropdownMenuItem asChild>
                  <Link to="/services" className="cursor-pointer">
                    <div className="space-y-1">
                      <div className="font-medium">Custom Gifting</div>
                      <p className="text-xs text-muted-foreground">
                        Request any in-game item
                      </p>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/services" className="cursor-pointer">
                    <div className="space-y-1">
                      <div className="font-medium">Cheap In-game Currency Method</div>
                      <p className="text-xs text-muted-foreground">
                        Discounted in-game currency
                      </p>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/services" className="cursor-pointer">
                    <div className="space-y-1">
                      <div className="font-medium">HWID Spoofer</div>
                      <p className="text-xs text-muted-foreground">
                        Universal unban service
                      </p>
                    </div>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Search and Actions */}
          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-[200px] lg:w-[300px] pl-8 bg-muted/50"
                />
              </div>
            </form>

            <CartDrawer />

            {user ? (
              <Button variant="ghost" size="icon" asChild>
                <Link to="/dashboard">
                  <User className="h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <Button variant="ghost" onClick={() => setAuthDialogOpen(true)}>
                Sign In
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {games.map((game) => (
                    <div key={game.name} className="space-y-2">
                      <h3 className="font-semibold text-primary">{game.name}</h3>
                      <div className="ml-4 space-y-1">
                        {game.categories.map((category) => (
                          <Link
                            key={category}
                            to={`/products?game=${encodeURIComponent(game.name)}&type=${encodeURIComponent(category)}`}
                            className="block text-sm text-muted-foreground hover:text-foreground py-1"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {category}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
    </header>
  );
}
