import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FilterSidebar, { FilterOptions } from "@/components/products/FilterSidebar";
import ProductCard, { Product } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, Plus } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);
  const { isAdmin } = useAuth();
  const { toast } = useToast();
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: 0,
    image: "",
    category: "accounts",
    game: "cs2",
    access_type: "full",
    rank: "",
    skins: 0,
    rating: 5,
    in_stock: true,
    featured: false,
  });
  const [filters, setFilters] = useState<FilterOptions>({
    games: [],
    categories: [],
    accessTypes: [],
    serviceTypes: [],
    priceRange: [0, 1000],
    inStockOnly: false,
  });

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    const gameParam = searchParams.get('game');
    if (gameParam) {
      setFilters(prev => ({ ...prev, games: [gameParam] }));
    }
  }, [searchParams]);

  const loadProducts = async () => {
    const { data, error } = await supabase.from('products').select('*');
    
    if (data) {
      const mappedProducts: Product[] = data.map((p: any) => ({
        id: p.id,
        name: p.name,
        price: parseFloat(p.price),
        image: p.image_url,
        category: p.category,
        game: p.game,
        accessType: p.access_type as any,
        serviceType: p.service_type,
        rank: p.rank,
        skins: p.skins,
        rating: p.rating ? parseFloat(p.rating) : undefined,
        inStock: p.in_stock,
        featured: p.featured,
      }));
      setAllProducts(mappedProducts);
    }
    setLoading(false);
  };

  const handleAddProduct = async () => {
    const { error } = await supabase
      .from('products')
      .insert({
        name: newProduct.name,
        price: newProduct.price,
        image_url: newProduct.image,
        category: newProduct.category,
        game: newProduct.game,
        access_type: newProduct.access_type,
        rank: newProduct.rank,
        skins: newProduct.skins,
        rating: newProduct.rating,
        in_stock: newProduct.in_stock,
        featured: newProduct.featured,
      });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to add product",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Product added successfully",
      });
      setAddOpen(false);
      setNewProduct({
        name: "",
        price: 0,
        image: "",
        category: "accounts",
        game: "cs2",
        access_type: "full",
        rank: "",
        skins: 0,
        rating: 5,
        in_stock: true,
        featured: false,
      });
      loadProducts();
    }
  };

  const filteredProducts = allProducts.filter((product) => {
    if (filters.games.length > 0 && !filters.games.includes(product.game)) {
      return false;
    }
    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(product.category)
    ) {
      return false;
    }
    if (
      filters.accessTypes.length > 0 &&
      product.accessType &&
      !filters.accessTypes.includes(product.accessType)
    ) {
      return false;
    }
    if (
      filters.serviceTypes.length > 0 &&
      product.serviceType &&
      !filters.serviceTypes.includes(product.serviceType)
    ) {
      return false;
    }
    if (filters.inStockOnly && !product.inStock) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen w-full bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">All Products</h1>
              <p className="text-muted-foreground mt-2">
                {filteredProducts.length} products found
              </p>
            </div>

            <div className="flex gap-2">
              {isAdmin && (
                <Button onClick={() => setAddOpen(true)} className="bg-gradient-to-r from-primary to-secondary">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              )}

              {/* Mobile Filter Toggle */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                  <FilterSidebar filters={filters} onFilterChange={setFilters} />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Products Grid with Sidebar */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block flex-shrink-0">
              <FilterSidebar filters={filters} onFilterChange={setFilters} />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onUpdate={loadProducts} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-muted-foreground text-lg">
                    No products found matching your filters
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() =>
                      setFilters({
                        games: [],
                        categories: [],
                        accessTypes: [],
                        serviceTypes: [],
                        priceRange: [0, 1000],
                        inStockOnly: false,
                      })
                    }
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="new-name">Name</Label>
              <Input
                id="new-name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-price">Price</Label>
              <Input
                id="new-price"
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-image">Image URL</Label>
              <Input
                id="new-image"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-category">Category</Label>
              <Input
                id="new-category"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-game">Game</Label>
              <Input
                id="new-game"
                value={newProduct.game}
                onChange={(e) => setNewProduct({ ...newProduct, game: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-rank">Rank</Label>
              <Input
                id="new-rank"
                value={newProduct.rank}
                onChange={(e) => setNewProduct({ ...newProduct, rank: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-skins">Skins</Label>
              <Input
                id="new-skins"
                type="number"
                value={newProduct.skins}
                onChange={(e) => setNewProduct({ ...newProduct, skins: parseInt(e.target.value) })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAddProduct}>Add Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
