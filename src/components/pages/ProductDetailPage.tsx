import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard, { Product } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ShoppingCart, Shield, Star, Check, ArrowLeft, Heart, AlertCircle } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabase';
import ViewersCounter from '@/components/common/ViewersCounter';
import FlashSaleTimer from '@/components/common/FlashSaleTimer';
import WhyChooseUs from '@/components/common/WhyChooseUs';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    if (!id) return;

    const { data: productData } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (productData) {
      const mappedProduct: Product = {
        id: productData.id,
        name: productData.name,
        price: parseFloat(productData.price),
        image: productData.image_url,
        category: productData.category,
        game: productData.game,
        accessType: productData.access_type as any,
        rank: productData.rank,
        skins: productData.skins,
        rating: productData.rating ? parseFloat(productData.rating) : undefined,
        inStock: productData.in_stock,
        featured: productData.featured,
      };
      setProduct(mappedProduct);

      const { data: related } = await supabase
        .from('products')
        .select('*')
        .eq('game', productData.game)
        .neq('id', id)
        .limit(4);

      if (related) {
        setRelatedProducts(
          related.map((p: any) => ({
            id: p.id,
            name: p.name,
            price: parseFloat(p.price),
            image: p.image_url,
            category: p.category,
            game: p.game,
            accessType: p.access_type,
            rank: p.rank,
            skins: p.skins,
            rating: p.rating ? parseFloat(p.rating) : undefined,
            inStock: p.in_stock,
            featured: p.featured,
          }))
        );
      }

      const { data: reviewsData } = await supabase
        .from('reviews')
        .select('*, users(full_name)')
        .eq('product_id', id)
        .order('created_at', { ascending: false });

      if (reviewsData) {
        setReviews(reviewsData);
      }
    }

    setLoading(false);
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      toast({
        title: 'Added to cart!',
        description: `${product.name} has been added to your cart.`,
      });
    }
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

  if (!product) {
    return (
      <div className="min-h-screen w-full bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground">Product not found</p>
          <Button asChild className="mt-4">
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
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/products">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <div className="aspect-video rounded-lg overflow-hidden border border-border/50">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <Badge variant="outline">{product.game}</Badge>
                <Badge variant="outline">{product.category}</Badge>
                {product.featured && <Badge className="bg-gradient-to-r from-primary to-secondary">Featured</Badge>}
                <ViewersCounter />
              </div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              {product.rating && (
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating!)
                            ? 'fill-yellow-500 text-yellow-500'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({reviews.length} reviews)
                  </span>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-4">
              {product.accessType && (
                <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                  <Shield className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">{product.accessType}</p>
                    <p className="text-sm text-muted-foreground">
                      {product.accessType === 'Full Access'
                        ? 'Includes email access and full account control'
                        : '7-day warranty, Steam/game access only'}
                    </p>
                  </div>
                </div>
              )}

              {product.rank && (
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  <span className="font-medium">Rank: {product.rank}</span>
                </div>
              )}

              {product.skins !== undefined && (
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  <span className="font-medium">{product.skins}+ Skins Included</span>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-4">
              <FlashSaleTimer discount={15} />
              
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  ${product.price}
                </span>
                <span className="text-2xl text-muted-foreground line-through">
                  ${(product.price * 1.18).toFixed(2)}
                </span>
                {!product.inStock && (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary"
                  size="lg"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="lg">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <Card className="border-border/50">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="font-semibold">100% Satisfaction Guarantee</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent" />
                  <span>Instant delivery (0-2 hours max)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent" />
                  <span>Secure encrypted payment</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent" />
                  <span>24/7 Telegram support</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="font-semibold">40% cheaper than competitors</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="description" className="mb-12">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Product Details</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>
                    This is a premium {product.game} {product.category.toLowerCase()} with verified quality.
                  </p>
                  {product.accessType && (
                    <p>
                      <strong>Access Type:</strong> {product.accessType}
                    </p>
                  )}
                  {product.rank && (
                    <p>
                      <strong>Rank:</strong> {product.rank}
                    </p>
                  )}
                  {product.skins !== undefined && (
                    <p>
                      <strong>Skins:</strong> {product.skins}+ premium skins included
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="reviews" className="space-y-4">
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold">{review.users?.full_name || 'Anonymous'}</p>
                        <div className="flex mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < review.rating
                                  ? 'fill-yellow-500 text-yellow-500'
                                  : 'text-muted-foreground'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(review.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                  No reviews yet. Be the first to review this product!
                </CardContent>
              </Card>
            )}
          </TabsContent>
          <TabsContent value="faq" className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How long does delivery take?</AccordionTrigger>
                    <AccordionContent>
                      All products are delivered within 0-2 hours after payment confirmation. For accounts, you'll receive login details via Telegram. For cheats and HWID spoofers, you'll get download links instantly.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
                    <AccordionContent>
                      We accept Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and BNB Chain. Cryptocurrency payments ensure fast, secure, and anonymous transactions.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>Is there a money-back guarantee?</AccordionTrigger>
                    <AccordionContent>
                      Yes! We offer a 100% satisfaction guarantee. If you're not satisfied with your purchase, contact us within 24 hours and we'll resolve the issue or provide a refund.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>Are the cheats undetected?</AccordionTrigger>
                    <AccordionContent>
                      All our cheats are regularly updated and tested to remain undetected. We only offer premium, private cheats with excellent track records. However, no cheat is 100% undetectable forever - use at your own risk.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-5">
                    <AccordionTrigger>What's the difference between Full Access and Limited Access accounts?</AccordionTrigger>
                    <AccordionContent>
                      <strong>Full Access:</strong> Includes email access, allowing you to change all account details and have complete control.<br/>
                      <strong>Limited Access:</strong> Game/platform access only with a 7-day warranty. Email is not included, but you get the same gameplay experience at a lower price.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-6">
                    <AccordionTrigger>How do I contact support?</AccordionTrigger>
                    <AccordionContent>
                      Our support team is available 24/7 on Telegram. After making a payment, contact us with your transaction ID and screenshot. We typically respond within minutes.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mb-12">
          <WhyChooseUs />
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
                  <ProductCard product={relatedProduct} />
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
