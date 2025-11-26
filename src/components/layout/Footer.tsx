import { Shield, Mail, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img src="https://i.imgur.com/R2Lb1WM.png" alt="CheatsVault Store" className="h-12 w-auto" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">
                  CheatsVault Store
                </span>
                <span className="text-xs text-orange-500 font-medium">
                  Premium Cheats Marketplace
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted marketplace for premium gaming accounts, cheats, and
              services.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-accent" />
              <span className="text-muted-foreground">Secure & Verified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/products" className="hover:text-foreground transition-colors">
                  Browse Products
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-foreground transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/games" className="hover:text-foreground transition-colors">
                  All Games
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-foreground transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Games */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary">Games</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/games" className="hover:text-foreground transition-colors">
                  All Games
                </Link>
              </li>
              <li>
                <Link to="/products?game=CS2" className="hover:text-foreground transition-colors">
                  CS2 Products
                </Link>
              </li>
              <li>
                <Link to="/products?game=Fortnite" className="hover:text-foreground transition-colors">
                  Fortnite Products
                </Link>
              </li>
              <li>
                <Link to="/products?game=Valorant" className="hover:text-foreground transition-colors">
                  Valorant Products
                </Link>
              </li>
              <li>
                <Link to="/products?game=GTA V" className="hover:text-foreground transition-colors">
                  GTA V Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary">Support</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  support@cheatsvault.store
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Telegram (Coming Soon)
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <p className="text-xs text-muted-foreground">
                Available 24/7 for support
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} CheatsVault Store. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/refund-policy" className="hover:text-foreground transition-colors">
              Refund Policy
            </Link>
            <Link to="/blog" className="hover:text-foreground transition-colors">
              Blog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
