import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabase';
import { Mail, Gift, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert({ email });

      if (error) {
        if (error.code === '23505') {
          toast({
            title: 'Already subscribed',
            description: 'This email is already on our newsletter list.',
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: '🎉 Successfully subscribed!',
          description: 'Check your email for a 10% discount code!',
        });
        setEmail('');
      }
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

  return (
    <Card className="bg-gradient-to-br from-purple-500/20 via-cyan-500/20 to-green-500/20 border-2 border-primary/30 backdrop-blur">
      <CardContent className="p-8 md:p-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Mail className="h-12 w-12 text-primary" />
            <Gift className="h-10 w-10 text-yellow-500" />
          </div>
          <h3 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Get 10% OFF Your First Order!
          </h3>
          <p className="text-lg text-muted-foreground mb-6">
            Subscribe to our newsletter for exclusive deals, flash sales, new products, and insider gaming tips
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6">
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 h-12 text-base bg-background/50 backdrop-blur"
            />
            <Button 
              type="submit" 
              disabled={loading}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 font-bold h-12 px-8"
            >
              {loading ? 'Subscribing...' : 'Get Discount'}
              <Zap className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Gift className="h-4 w-4 text-green-500" />
              <span>Exclusive Deals</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-500" />
              <span>Flash Sales</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-blue-500" />
              <span>No Spam</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
