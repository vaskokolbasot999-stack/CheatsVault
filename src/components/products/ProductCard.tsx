import { ShoppingCart, Shield, Star, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/lib/supabase";
import { useNavigate } from "react-router-dom";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  game: string;
  accessType?: "Full Access" | "Game Access Only";
  serviceType?: string;
  rank?: string;
  skins?: number;
  rating?: number;
  inStock: boolean;
  featured?: boolean;
}

interface ProductCardProps {
  product: Product;
  onUpdate?: () => void;
}

export default function ProductCard({ product, onUpdate }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);
  const [editedProduct, setEditedProduct] = useState(product);

  const getGameColor = (game: string) => {
    const colors: Record<string, string> = {
      'CS2': 'hsl(38 92% 50%)',
      'Fortnite': 'hsl(271 76% 53%)',
      'Valorant': 'hsl(0 0% 100%)',
      'FiveM': 'hsl(142 76% 50%)',
    };
    return colors[game] || 'hsl(263 70% 60%)';
  };

  const getGameGradient = (game: string) => {
    const gradients: Record<string, string> = {
      'CS2': 'from-orange-500 to-yellow-500',
      'Fortnite': 'from-purple-500 to-pink-500',
      'Valorant': 'from-white to-red-500',
      'FiveM': 'from-green-500 to-emerald-500',
    };
    return gradients[game] || 'from-primary to-secondary';
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Always sync with the latest product data when opening edit dialog
    setEditedProduct({
      ...product,
      image: product.image // Ensure image field is set correctly
    });
    setEditOpen(true);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!confirm('Are you sure you want to delete this product?')) return;

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', product.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete product",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Product deleted successfully",
      });
      onUpdate?.();
    }
  };

  const handleSave = async () => {
    const updateData = {
      name: editedProduct.name,
      price: editedProduct.price,
      image_url: editedProduct.image,
      category: editedProduct.category,
      game: editedProduct.game,
      access_type: editedProduct.accessType,
      rank: editedProduct.rank,
      skins: editedProduct.skins,
      rating: editedProduct.rating,
      in_stock: editedProduct.inStock,
      featured: editedProduct.featured,
    };

    console.log('Saving product:', product.id, updateData);

    const { data, error } = await supabase
      .from('products')
      .update(updateData)
      .eq('id', product.id)
      .select();

    if (error) {
      console.error('Error updating product:', error);
      toast({
        title: "Error",
        description: `Failed to update product: ${error.message}`,
        variant: "destructive",
      });
    } else {
      console.log('Product updated successfully:', data);
      toast({
        title: "Success",
        description: "Product updated successfully",
      });
      setEditOpen(false);
      onUpdate?.();
    }
  };

  return (
    <>
      <Card 
        className="group overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 cursor-pointer relative"
        onClick={handleCardClick}
        style={{
          boxShadow: `0 0 20px ${getGameColor(product.game)}15`,
        }}
      >
        <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-muted to-background">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
          />
          <div 
            className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity"
            style={{
              background: `linear-gradient(135deg, ${getGameColor(product.game)}40 0%, transparent 100%)`
            }}
          />
          {product.featured && (
            <Badge className={`absolute top-2 left-2 bg-gradient-to-r ${getGameGradient(product.game)} border-0 shadow-lg`}>
              ⭐ Featured
            </Badge>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/90 backdrop-blur-sm flex items-center justify-center">
              <Badge variant="destructive" className="text-lg px-4 py-2">Out of Stock</Badge>
            </div>
          )}
          {isAdmin && (
            <div className="absolute top-2 right-2 flex gap-2">
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8"
                onClick={handleEdit}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="destructive"
                className="h-8 w-8"
                onClick={handleDelete}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1 flex-1">
            <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge 
                variant="outline" 
                className="text-xs border-2 font-semibold"
                style={{
                  borderColor: getGameColor(product.game),
                  color: getGameColor(product.game),
                }}
              >
                {product.game}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {product.category}
              </Badge>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-2 text-xs text-muted-foreground">
          {product.accessType && (
            <div className="flex items-center gap-2">
              <Shield className="h-3 w-3" />
              <span className={product.accessType === "Full Access" ? "text-accent" : ""}>
                {product.accessType}
              </span>
            </div>
          )}
          {product.rank && (
            <div className="flex items-center gap-2">
              <Star className="h-3 w-3" />
              <span>{product.rank}</span>
            </div>
          )}
          {product.skins !== undefined && (
            <div className="text-xs">
              <span className="text-primary">{product.skins}+</span> Skins
            </div>
          )}
        </div>

        {/* Access Type Info */}
        {product.accessType && (
          <div className="text-xs p-2 rounded-md bg-muted/50">
            {product.accessType === "Full Access" ? (
              <p className="text-accent">✓ Email included • Full control</p>
            ) : (
              <p className="text-muted-foreground">7-day warranty • No email</p>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span 
            className="text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(to right, ${getGameColor(product.game)}, hsl(45 100% 51%))`
            }}
          >
            ${product.price}
          </span>
          {product.rating && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
              <span>{product.rating}</span>
            </div>
          )}
        </div>
        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`bg-gradient-to-r ${getGameGradient(product.game)} hover:opacity-90 border-0 shadow-lg font-semibold`}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>

    <Dialog open={editOpen} onOpenChange={setEditOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={editedProduct.name}
              onChange={(e) => setEditedProduct({ ...editedProduct, name: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="price">Price</Label>
            <Input
              id="price"
              type="number"
              value={editedProduct.price}
              onChange={(e) => setEditedProduct({ ...editedProduct, price: parseFloat(e.target.value) })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="image">Image URL</Label>
            <Input
              id="image"
              value={editedProduct.image}
              onChange={(e) => setEditedProduct({ ...editedProduct, image: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={editedProduct.category}
              onChange={(e) => setEditedProduct({ ...editedProduct, category: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="game">Game</Label>
            <Input
              id="game"
              value={editedProduct.game}
              onChange={(e) => setEditedProduct({ ...editedProduct, game: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="rank">Rank</Label>
            <Input
              id="rank"
              value={editedProduct.rank || ''}
              onChange={(e) => setEditedProduct({ ...editedProduct, rank: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="skins">Skins</Label>
            <Input
              id="skins"
              type="number"
              value={editedProduct.skins || ''}
              onChange={(e) => setEditedProduct({ ...editedProduct, skins: parseInt(e.target.value) })}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="inStock"
              checked={editedProduct.inStock}
              onCheckedChange={(checked) => setEditedProduct({ ...editedProduct, inStock: checked as boolean })}
            />
            <Label htmlFor="inStock" className="cursor-pointer">In Stock</Label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    </>
  );
}
