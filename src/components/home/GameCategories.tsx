import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const games = [
  {
    name: "CS2",
    description: "Counter-Strike 2 accounts, cheats, and boosting services",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    gradient: "from-orange-900/70 to-red-900/70",
  },
  {
    name: "Fortnite",
    description: "Rare skins, OG accounts, and premium cheats",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80",
    gradient: "from-purple-900/70 to-pink-900/70",
  },
  {
    name: "Valorant",
    description: "Radiant accounts, undetected cheats, and rank boosting",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80",
    gradient: "from-red-900/70 to-pink-900/70",
  },
  {
    name: "GTA V / FiveM",
    description: "Modded accounts, FiveM ready, leveling & money services",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&q=80",
    gradient: "from-green-900/70 to-emerald-900/70",
  },
];

export default function GameCategories() {
  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Browse by{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Game
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Select your favorite game and explore our extensive collection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game) => (
            <Link key={game.name} to={`/products?game=${game.name}`}>
              <Card
                className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl cursor-pointer relative"
                style={{
                  boxShadow: `0 0 30px ${game.gradient.includes('orange') ? 'hsl(38 92% 50% / 0.2)' : 
                              game.gradient.includes('purple') ? 'hsl(271 76% 53% / 0.2)' : 
                              game.gradient.includes('red') && game.gradient.includes('orange') ? 'hsl(0 84% 60% / 0.2)' :
                              game.gradient.includes('red') && game.gradient.includes('pink') ? 'hsl(0 0% 100% / 0.2)' :
                              'hsl(142 76% 50% / 0.2)'}`
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${game.gradient} opacity-70 group-hover:opacity-80 transition-opacity`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-4xl font-black text-white drop-shadow-2xl tracking-tight">
                      {game.name}
                    </h3>
                  </div>
                </div>
                <CardContent className="p-5 space-y-3 bg-gradient-to-b from-card/80 to-card/60 backdrop-blur-sm">
                  <p className="text-sm text-muted-foreground line-clamp-2 font-medium">
                    {game.description}
                  </p>
                  <Button
                    variant="ghost"
                    className={`w-full bg-gradient-to-r ${game.gradient} hover:opacity-90 text-white font-semibold border-0`}
                  >
                    View Products
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
