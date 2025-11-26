import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const games = [
  {
    name: "Counter-Strike 2",
    slug: "CS2",
    description: "Premium CS2 accounts with various ranks, Prime Status, Premier Ready, and Faceit Level 0-10 options. Also featuring undetected cheats including Legit, Rage, Faceit cheats, and more.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    categories: ["Premier Ready Accounts", "Prime Status Accounts", "Faceit Accounts (Level 0-10)", "Legit Cheats", "Rage Cheats", "Faceit Cheats", "HWID Spoofers", "Steam Giftcards"]
  },
  {
    name: "Fortnite",
    slug: "Fortnite",
    description: "Fortnite accounts with various skin counts, ranked and unranked options, OG accounts, and random accounts. Plus undetected cheats for competitive advantage.",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80",
    categories: ["Ranked Accounts", "Unranked Accounts", "OG Accounts", "Random Accounts (0-800 Skins)", "Aimbot", "ESP", "Skinchanger", "V-Bucks Cards"]
  },
  {
    name: "Valorant",
    slug: "Valorant",
    description: "Valorant accounts with Radiant and Unranked options. Featuring undetected cheats including ESP, Aimbot, Triggerbot, and more.",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80",
    categories: ["Radiant Accounts", "Unranked Accounts", "ESP", "Aimbot", "Triggerbot", "Ragebot", "Skinchanger", "Riot Points Cards"]
  },
  {
    name: "GTA V / FiveM",
    slug: "GTA V",
    description: "GTA V and FiveM accounts, modded accounts, Rage MP ready accounts. Includes mod menus, cheats, leveling services, and money drop services.",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
    categories: ["FiveM Ready", "Rage MP", "Modded Accounts", "Mod Menu", "ESP", "Aimbot", "Leveling Service", "Money Drop", "Shark Cards"]
  }
];

export default function GamesPage() {
  return (
    <div className="container mx-auto px-4 py-12 bg-background">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Supported Games
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Browse our extensive collection of accounts, cheats, and services for the most popular competitive games
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {games.map((game) => (
          <Card key={game.slug} className="overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={game.image} 
                alt={game.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {game.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                {game.description}
              </p>
              
              <div>
                <h4 className="font-semibold text-sm mb-2 text-foreground">Available Products:</h4>
                <div className="flex flex-wrap gap-2">
                  {game.categories.map((category) => (
                    <span 
                      key={category}
                      className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              <Link to={`/products?game=${game.slug}`}>
                <Button className="w-full bg-gradient-to-r from-primary to-secondary">
                  Browse {game.name} Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
