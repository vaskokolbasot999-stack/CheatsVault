import { Filter } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

export interface FilterOptions {
  games: string[];
  categories: string[];
  accessTypes: string[];
  serviceTypes: string[];
  priceRange: [number, number];
  inStockOnly: boolean;
}

interface FilterSidebarProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  availableGames?: string[];
  availableCategories?: string[];
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  availableGames = ["CS2", "Fortnite", "Valorant", "GTA V"],
  availableCategories = ["Accounts", "Cheats", "Services", "Giftcards"],
}: FilterSidebarProps) {
  const toggleGame = (game: string) => {
    const newGames = filters.games.includes(game)
      ? filters.games.filter((g) => g !== game)
      : [...filters.games, game];
    onFilterChange({ ...filters, games: newGames });
  };

  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: newCategories });
  };

  const toggleServiceType = (serviceType: string) => {
    const newServiceTypes = filters.serviceTypes.includes(serviceType)
      ? filters.serviceTypes.filter((s) => s !== serviceType)
      : [...filters.serviceTypes, serviceType];
    onFilterChange({ ...filters, serviceTypes: newServiceTypes });
  };

  const setAccessType = (accessType: string) => {
    onFilterChange({
      ...filters,
      accessTypes: accessType === "all" ? [] : [accessType],
    });
  };

  const resetFilters = () => {
    onFilterChange({
      games: [],
      categories: [],
      accessTypes: [],
      serviceTypes: [],
      priceRange: [0, 1000],
      inStockOnly: false,
    });
  };

  return (
    <div className="w-full lg:w-64 space-y-6 bg-card border border-border/50 rounded-lg p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <h3 className="font-semibold">Filters</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetFilters}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Reset
        </Button>
      </div>

      <ScrollArea className="h-[calc(100vh-250px)]">
        <div className="space-y-6 pr-4">
          {/* Games Filter */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold text-primary">Games</Label>
            <div className="space-y-2">
              {availableGames.map((game) => (
                <div key={game} className="flex items-center space-x-2">
                  <Checkbox
                    id={`game-${game}`}
                    checked={filters.games.includes(game)}
                    onCheckedChange={() => toggleGame(game)}
                  />
                  <label
                    htmlFor={`game-${game}`}
                    className="text-sm cursor-pointer hover:text-primary transition-colors"
                  >
                    {game}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Category Filter */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold text-primary">Category</Label>
            <div className="space-y-2">
              {availableCategories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category}`}
                    checked={filters.categories.includes(category)}
                    onCheckedChange={() => toggleCategory(category)}
                  />
                  <label
                    htmlFor={`category-${category}`}
                    className="text-sm cursor-pointer hover:text-primary transition-colors"
                  >
                    {category}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Service Type Filter - Removed */}
          {filters.categories.includes("Services") && (
            <>
              <Separator />
            </>
          )}

          {/* Access Type Filter */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold text-primary">Access Type</Label>
            <RadioGroup
              value={filters.accessTypes[0] || "all"}
              onValueChange={setAccessType}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="access-all" />
                <label
                  htmlFor="access-all"
                  className="text-sm cursor-pointer hover:text-primary transition-colors"
                >
                  All
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Full Access" id="access-full" />
                <label
                  htmlFor="access-full"
                  className="text-sm cursor-pointer hover:text-primary transition-colors"
                >
                  Full Access
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Game Access Only" id="access-limited" />
                <label
                  htmlFor="access-limited"
                  className="text-sm cursor-pointer hover:text-primary transition-colors"
                >
                  Game Access Only
                </label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          {/* Stock Filter */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="in-stock"
                checked={filters.inStockOnly}
                onCheckedChange={(checked) =>
                  onFilterChange({ ...filters, inStockOnly: checked as boolean })
                }
              />
              <label
                htmlFor="in-stock"
                className="text-sm cursor-pointer hover:text-primary transition-colors"
              >
                In Stock Only
              </label>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
