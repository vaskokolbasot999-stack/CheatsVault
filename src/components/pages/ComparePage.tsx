import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X, Star } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Product } from '@/components/products/ProductCard';

export default function ComparePage() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ids = searchParams.get('ids')?.split(',') || [];
    if (ids.length > 0) {
      loadProducts(ids);
    } else {
      setLoading(false);
    }
  }, [searchParams]);

  const loadProducts = async (ids: string[]) => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .in('id', ids);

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
      setProducts(mappedProducts);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="min-h-screen w-full bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground mb-4">No products to compare</p>
          <Button asChild>
            <Link to="/products">Browse Products</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Compare Products</h1>

        <div className="overflow-x-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-w-max">
            {products.map((product) => (
              <Card key={product.id} className="w-80">
                <CardHeader>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline">{product.game}</Badge>
                    <Badge variant="outline">{product.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Price</span>
                    <span className="text-2xl font-bold text-primary">
                      ${product.price}
                    </span>
                  </div>

                  {product.accessType && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Access Type</span>
                      <Badge>{product.accessType}</Badge>
                    </div>
                  )}

                  {product.rank && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Rank</span>
                      <span className="text-sm font-medium">{product.rank}</span>
                    </div>
                  )}

                  {product.skins !== undefined && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Skins</span>
                      <span className="text-sm font-medium">{product.skins}+</span>
                    </div>
                  )}

                  {product.rating && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Stock</span>
                    {product.inStock ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : (
                      <X className="h-5 w-5 text-red-500" />
                    )}
                  </div>

                  <Button asChild className="w-full">
                    <Link to={`/product/${product.id}`}>View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
