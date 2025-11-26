import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard, { Product } from "@/components/products/ProductCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

export default function FeaturedProducts() {
  const [selectedTab, setSelectedTab] = useState("all");
  const [mockProducts, setMockProducts] = useState<Product[]>([]);
  const { isAdmin } = useAuth();
  const { toast } = useToast();
  const [addOpen, setAddOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: 0,
    image: "",
    category: "accounts",
    game: "CS2",
    access_type: "full",
    rank: "",
    skins: 0,
    rating: 5,
    in_stock: true,
    featured: true,
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const { data } = await supabase.from('products').select('*').eq('featured', true);
    
    if (data) {
      const mappedProducts: Product[] = data.map((p: any) => ({
        id: p.id,
        name: p.name,
        price: parseFloat(p.price),
        image: p.image_url,
        category: p.category,
        game: p.game,
        accessType: p.access_type as any,
        rank: p.rank,
        skins: p.skins,
        rating: p.rating ? parseFloat(p.rating) : undefined,
        inStock: p.in_stock,
        featured: p.featured,
      }));
      
      // Get only 1 product per game
      const uniqueGames = ['CS2', 'Fortnite', 'Valorant', 'GTA V'];
      const onePerGame = uniqueGames.map(game => 
        mappedProducts.find(p => p.game === game)
      ).filter(Boolean) as Product[];
      
      setMockProducts(onePerGame);
    }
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
        game: "CS2",
        access_type: "full",
        rank: "",
        skins: 0,
        rating: 5,
        in_stock: true,
        featured: true,
      });
      loadProducts();
    }
  };

  const filteredProducts =
    selectedTab === "all"
      ? mockProducts
      : mockProducts.filter((p) => p.game === selectedTab);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center gap-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Featured{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Products
              </span>
            </h2>
            {isAdmin && (
              <Button onClick={() => setAddOpen(true)} size="sm" className="bg-gradient-to-r from-primary to-secondary">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            )}
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Handpicked premium accounts, cheats, and services for the best gaming
            experience
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-6 mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="CS2">CS2</TabsTrigger>
            <TabsTrigger value="Fortnite">Fortnite</TabsTrigger>
            <TabsTrigger value="Valorant">Valorant</TabsTrigger>
            <TabsTrigger value="GTA V">GTA V/FiveM</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedTab} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onUpdate={loadProducts} />
              ))}
            </div>
            <div className="text-center">
              <Link to="/products">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary">
                  Browse All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Featured Product</DialogTitle>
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
    </section>
  );
}
