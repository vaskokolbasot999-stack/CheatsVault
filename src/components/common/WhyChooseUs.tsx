import { TrendingDown, Shield, Zap, Award, Star, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: TrendingDown,
      title: '40% Cheaper Than Competitors',
      description: 'Save big compared to Eldorado.gg, PlayerAuctions, and other marketplaces',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      icon: Zap,
      title: 'Lightning Fast Delivery',
      description: 'Get your accounts and cheats within 0-2 hours, not days',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      icon: Shield,
      title: '100% Secure & Verified',
      description: 'All products tested and verified before delivery',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Award,
      title: 'Premium Quality Guaranteed',
      description: 'Only the best accounts and undetected cheats',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="space-y-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
            Why CheatsVault Store?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The best prices, fastest delivery, and highest quality in the gaming marketplace
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <Card 
              key={index} 
              className="border-primary/20 hover:border-primary/40 transition-all hover:scale-105 bg-card/50 backdrop-blur"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`${reason.bgColor} p-4 rounded-xl`}>
                    <reason.icon className={`h-7 w-7 ${reason.color}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-2 border-primary/30 bg-gradient-to-br from-purple-500/10 via-cyan-500/10 to-green-500/10 backdrop-blur">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="h-6 w-6 text-primary" />
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            </div>
            <p className="text-2xl font-bold mb-3">
              Join 15,000+ satisfied customers worldwide!
            </p>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Don't overpay on other marketplaces. Get the same premium quality for 40% less with instant delivery and 24/7 support.
            </p>
            <Button 
              asChild 
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-lg px-10 py-6 shadow-2xl shadow-purple-500/50 font-bold"
            >
              <Link to="/products">
                Start Shopping Now
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
