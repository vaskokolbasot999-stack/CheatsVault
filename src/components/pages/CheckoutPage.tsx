import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabase';
import { Lock, Bitcoin, Send, AlertTriangle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<any>(null);
  const [discountLoading, setDiscountLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('btc');
  const [formData, setFormData] = useState({
    email: user?.email || '',
    telegram: '',
    discord: '',
  });

  const calculateTotal = () => {
    let total = totalPrice;
    if (appliedDiscount) {
      if (appliedDiscount.discount_percent) {
        total -= (total * appliedDiscount.discount_percent) / 100;
      } else if (appliedDiscount.discount_amount) {
        total -= appliedDiscount.discount_amount;
      }
    }
    return Math.max(0, total);
  };

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) return;
    setDiscountLoading(true);

    try {
      const { data, error } = await supabase
        .from('discount_codes')
        .select('*')
        .eq('code', discountCode.toUpperCase())
        .eq('active', true)
        .single();

      if (error || !data) {
        toast({
          title: 'Invalid code',
          description: 'This discount code is not valid.',
          variant: 'destructive',
        });
        return;
      }

      if (data.expires_at && new Date(data.expires_at) < new Date()) {
        toast({
          title: 'Expired code',
          description: 'This discount code has expired.',
          variant: 'destructive',
        });
        return;
      }

      if (data.max_uses && data.current_uses >= data.max_uses) {
        toast({
          title: 'Code limit reached',
          description: 'This discount code has reached its usage limit.',
          variant: 'destructive',
        });
        return;
      }

      if (data.min_purchase && totalPrice < data.min_purchase) {
        toast({
          title: 'Minimum not met',
          description: `Minimum purchase of $${data.min_purchase} required.`,
          variant: 'destructive',
        });
        return;
      }

      setAppliedDiscount(data);
      toast({
        title: 'Discount applied!',
        description: `${data.discount_percent ? data.discount_percent + '%' : '$' + data.discount_amount} off your order.`,
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setDiscountLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.telegram || !formData.discord) {
      toast({
        title: 'Missing information',
        description: 'Please provide email, Telegram username, and Discord tag.',
        variant: 'destructive',
      });
      return;
    }
    
    setLoading(true);

    try {
      const finalTotal = calculateTotal();
      
      if (user) {
        const discountAmount = appliedDiscount 
          ? appliedDiscount.discount_percent 
            ? (totalPrice * appliedDiscount.discount_percent) / 100 
            : appliedDiscount.discount_amount 
          : 0;

        const { data: order, error: orderError } = await supabase
          .from('orders')
          .insert({
            user_id: user.id,
            total_amount: finalTotal,
            status: 'pending',
            payment_method: paymentMethod,
            payment_email: formData.email,
            telegram_username: formData.telegram,
            discord_tag: formData.discord,
            discount_code: appliedDiscount?.code || null,
            discount_amount: discountAmount,
          })
          .select()
          .single();

        if (orderError) throw orderError;

        const orderItems = items.map((item) => ({
          order_id: order.id,
          product_id: item.id,
          quantity: item.quantity,
          price: item.price,
        }));

        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(orderItems);

        if (itemsError) throw itemsError;

        const paymentData: any = {
          order_id: order.id,
          payment_method: paymentMethod,
          payment_email: formData.email,
          amount: finalTotal,
          status: 'pending',
        };

        if (['btc', 'eth', 'sol', 'bnb'].includes(paymentMethod)) {
          paymentData.crypto_currency = paymentMethod.toUpperCase();
        }

        const { error: paymentError } = await supabase
          .from('payments')
          .insert(paymentData);

        if (paymentError) throw paymentError;

        if (appliedDiscount) {
          await supabase
            .from('discount_codes')
            .update({ current_uses: appliedDiscount.current_uses + 1 })
            .eq('id', appliedDiscount.id);
        }
      }

      clearCart();
      toast({
        title: 'Request Complete!',
        description: 'Awaiting confirmation. We will contact you on Telegram shortly.',
      });
      navigate('/');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen w-full bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground mb-4">Your cart is empty</p>
          <Button onClick={() => navigate('/products')}>Browse Products</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bitcoin className="h-5 w-5" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={paymentMethod} onValueChange={setPaymentMethod} className="w-full">
                  <TabsList className="grid w-full grid-cols-4 mb-6">
                    <TabsTrigger value="btc">BTC</TabsTrigger>
                    <TabsTrigger value="eth">ETH</TabsTrigger>
                    <TabsTrigger value="sol">SOL</TabsTrigger>
                    <TabsTrigger value="bnb">BNB</TabsTrigger>
                  </TabsList>

                  <TabsContent value="btc" className="space-y-4">
                    <Alert className="border-orange-500/50 bg-orange-500/10">
                      <Bitcoin className="h-4 w-4 text-orange-500" />
                      <AlertDescription>
                        <strong>Bitcoin (BTC) Payment</strong>
                        <p className="mt-2 text-sm">Send exactly <strong>${calculateTotal().toFixed(2)}</strong> worth of BTC to the address below.</p>
                      </AlertDescription>
                    </Alert>

                    <Alert className="border-red-500/50 bg-red-500/10">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <AlertDescription>
                        <strong>Important: Network Warning</strong>
                        <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                          <li>Only send BTC on the <strong>Bitcoin Network</strong></li>
                          <li>Sending on wrong network will result in <strong>permanent loss of funds</strong></li>
                          <li>Double-check the network before confirming transaction</li>
                          <li>We cannot recover funds sent to wrong network</li>
                        </ul>
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label>BTC Wallet Address</Label>
                      <div className="p-4 bg-muted rounded-lg font-mono text-sm break-all">
                        bc1qyqvyeervnsdangur7s808c4823af9l8m9w5p52
                      </div>
                    </div>

                    <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm font-semibold">Don't know how to buy crypto?</p>
                      <p className="text-sm text-muted-foreground">No worries! Our team will guide you through the entire process step by step.</p>
                      <Button className="w-full bg-gradient-to-r from-orange-500 to-yellow-600" asChild>
                        <a href="#" className="flex items-center justify-center gap-2">
                          <Send className="h-4 w-4" />
                          Get Help on Telegram
                        </a>
                      </Button>
                    </div>

                    <Alert className="border-blue-500/50 bg-blue-500/10">
                      <Send className="h-4 w-4 text-blue-500" />
                      <AlertDescription>
                        <strong>After Sending Payment:</strong>
                        <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                          <li><strong>Contact us on Telegram</strong> with your transaction ID and payment screenshot</li>
                          <li><strong>For Cheats/HWID Spoofers:</strong> Download links will be sent via Telegram</li>
                          <li><strong>For Accounts:</strong> Account details will be delivered within 0-2 hours</li>
                        </ul>
                      </AlertDescription>
                    </Alert>
                  </TabsContent>

                  <TabsContent value="eth" className="space-y-4">
                    <Alert className="border-purple-500/50 bg-purple-500/10">
                      <Bitcoin className="h-4 w-4 text-purple-500" />
                      <AlertDescription>
                        <strong>Ethereum (ETH) Payment</strong>
                        <p className="mt-2 text-sm">Send exactly <strong>${calculateTotal().toFixed(2)}</strong> worth of ETH to the address below.</p>
                      </AlertDescription>
                    </Alert>

                    <Alert className="border-red-500/50 bg-red-500/10">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <AlertDescription>
                        <strong>Important: Network Warning</strong>
                        <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                          <li>Only send ETH on the <strong>Ethereum Network (ERC-20)</strong></li>
                          <li>Sending on wrong network will result in <strong>permanent loss of funds</strong></li>
                          <li>Do NOT use BSC, Polygon, or other networks</li>
                          <li>We cannot recover funds sent to wrong network</li>
                        </ul>
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label>ETH Wallet Address</Label>
                      <div className="p-4 bg-muted rounded-lg font-mono text-sm break-all">
                        0x6b46b43fd65e97e4448cf98a3547c0de4f9a5849
                      </div>
                    </div>

                    <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm font-semibold">Don't know how to buy crypto?</p>
                      <p className="text-sm text-muted-foreground">No worries! Our team will guide you through the entire process step by step.</p>
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600" asChild>
                        <a href="#" className="flex items-center justify-center gap-2">
                          <Send className="h-4 w-4" />
                          Get Help on Telegram
                        </a>
                      </Button>
                    </div>

                    <Alert className="border-blue-500/50 bg-blue-500/10">
                      <Send className="h-4 w-4 text-blue-500" />
                      <AlertDescription>
                        <strong>After Sending Payment:</strong>
                        <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                          <li><strong>Contact us on Telegram</strong> with your transaction ID and payment screenshot</li>
                          <li><strong>For Cheats/HWID Spoofers:</strong> Download links will be sent via Telegram</li>
                          <li><strong>For Accounts:</strong> Account details will be delivered within 0-2 hours</li>
                        </ul>
                      </AlertDescription>
                    </Alert>
                  </TabsContent>

                  <TabsContent value="sol" className="space-y-4">
                    <Alert className="border-green-500/50 bg-green-500/10">
                      <Bitcoin className="h-4 w-4 text-green-500" />
                      <AlertDescription>
                        <strong>Solana (SOL) Payment</strong>
                        <p className="mt-2 text-sm">Send exactly <strong>${calculateTotal().toFixed(2)}</strong> worth of SOL to the address below.</p>
                      </AlertDescription>
                    </Alert>

                    <Alert className="border-red-500/50 bg-red-500/10">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <AlertDescription>
                        <strong>Important: Network Warning</strong>
                        <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                          <li>Only send SOL on the <strong>Solana Network</strong></li>
                          <li>Sending on wrong network will result in <strong>permanent loss of funds</strong></li>
                          <li>Double-check the network before confirming transaction</li>
                          <li>We cannot recover funds sent to wrong network</li>
                        </ul>
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label>SOL Wallet Address</Label>
                      <div className="p-4 bg-muted rounded-lg font-mono text-sm break-all">
                        C3gWoTJKSraQTsHSW5sZ1nUh9eg7uNiUCoLNA59VpgqD
                      </div>
                    </div>

                    <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm font-semibold">Don't know how to buy crypto?</p>
                      <p className="text-sm text-muted-foreground">No worries! Our team will guide you through the entire process step by step.</p>
                      <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600" asChild>
                        <a href="#" className="flex items-center justify-center gap-2">
                          <Send className="h-4 w-4" />
                          Get Help on Telegram
                        </a>
                      </Button>
                    </div>

                    <Alert className="border-blue-500/50 bg-blue-500/10">
                      <Send className="h-4 w-4 text-blue-500" />
                      <AlertDescription>
                        <strong>After Sending Payment:</strong>
                        <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                          <li><strong>Contact us on Telegram</strong> with your transaction ID and payment screenshot</li>
                          <li><strong>For Cheats/HWID Spoofers:</strong> Download links will be sent via Telegram</li>
                          <li><strong>For Accounts:</strong> Account details will be delivered within 0-2 hours</li>
                        </ul>
                      </AlertDescription>
                    </Alert>
                  </TabsContent>

                  <TabsContent value="bnb" className="space-y-4">
                    <Alert className="border-yellow-500/50 bg-yellow-500/10">
                      <Bitcoin className="h-4 w-4 text-yellow-500" />
                      <AlertDescription>
                        <strong>BNB Chain Payment</strong>
                        <p className="mt-2 text-sm">Send exactly <strong>${calculateTotal().toFixed(2)}</strong> worth of BNB to the address below.</p>
                      </AlertDescription>
                    </Alert>

                    <Alert className="border-red-500/50 bg-red-500/10">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <AlertDescription>
                        <strong>Important: Network Warning</strong>
                        <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                          <li>Only send BNB on the <strong>BNB Chain (BEP-20)</strong></li>
                          <li>Sending on wrong network will result in <strong>permanent loss of funds</strong></li>
                          <li>Do NOT use Ethereum or other networks</li>
                          <li>We cannot recover funds sent to wrong network</li>
                        </ul>
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label>BNB Wallet Address</Label>
                      <div className="p-4 bg-muted rounded-lg font-mono text-sm break-all">
                        0x6b46b43fd65e97e4448cf98a3547c0de4f9a5849
                      </div>
                    </div>

                    <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm font-semibold">Don't know how to buy crypto?</p>
                      <p className="text-sm text-muted-foreground">No worries! Our team will guide you through the entire process step by step.</p>
                      <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600" asChild>
                        <a href="#" className="flex items-center justify-center gap-2">
                          <Send className="h-4 w-4" />
                          Get Help on Telegram
                        </a>
                      </Button>
                    </div>

                    <Alert className="border-blue-500/50 bg-blue-500/10">
                      <Send className="h-4 w-4 text-blue-500" />
                      <AlertDescription>
                        <strong>After Sending Payment:</strong>
                        <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                          <li><strong>Contact us on Telegram</strong> with your transaction ID and payment screenshot</li>
                          <li><strong>For Cheats/HWID Spoofers:</strong> Download links will be sent via Telegram</li>
                          <li><strong>For Accounts:</strong> Account details will be delivered within 0-2 hours</li>
                        </ul>
                      </AlertDescription>
                    </Alert>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <div className="flex-1">
                        <p className="font-medium line-clamp-1">{item.name}</p>
                        <p className="text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  {appliedDiscount && (
                    <div className="flex justify-between text-sm text-green-500">
                      <span>Discount ({appliedDiscount.code})</span>
                      <span>
                        -$
                        {appliedDiscount.discount_percent
                          ? ((totalPrice * appliedDiscount.discount_percent) / 100).toFixed(2)
                          : appliedDiscount.discount_amount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Processing Fee</span>
                    <span>$0.00</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label>Discount Code</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                      disabled={!!appliedDiscount}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleApplyDiscount}
                      disabled={discountLoading || !!appliedDiscount}
                    >
                      {appliedDiscount ? 'Applied' : 'Apply'}
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    ${calculateTotal().toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information Card */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      We'll send if order is confirmed here
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telegram">Telegram Username *</Label>
                    <Input
                      id="telegram"
                      type="text"
                      placeholder="@yourusername"
                      value={formData.telegram}
                      onChange={(e) => setFormData({ ...formData, telegram: e.target.value })}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      We'll contact you here for delivery, verification and detailed instructions
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="discord">Discord Tag *</Label>
                    <Input
                      id="discord"
                      type="text"
                      placeholder="username#1234"
                      value={formData.discord}
                      onChange={(e) => setFormData({ ...formData, discord: e.target.value })}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      We'll contact you here for delivery, verification and detailed instructions
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0 shadow-lg font-bold text-lg py-6"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Request Complete, Awaiting Confirmation'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
