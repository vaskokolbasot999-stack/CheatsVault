import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard, { Product } from '@/components/products/ProductCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query) {
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    setLoading(true);
    const { data } = await supabase
      .from('products')
      .select('*')
      .or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%,game.ilike.%${searchQuery}%,category.ilike.%${searchQuery}%`);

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
      setResults(mappedProducts);
    }
    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: query });
    performSearch(query);
  };

  return (
    <div className="min-h-screen w-full bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </form>
        </div>

        {loading ? (
          <p className="text-center text-muted-foreground">Searching...</p>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-6">
              {results.length} {results.length === 1 ? 'result' : 'results'} for "{query}"
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`}>
                  <ProductCard product={product} />
                </Link>
              ))}
            </div>
            {results.length === 0 && query && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found. Try a different search term.</p>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
