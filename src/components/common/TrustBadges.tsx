import { Shield, Clock, Users, Award, CheckCircle, Headphones } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function TrustBadges() {
  const badges = [
    {
      icon: Shield,
      title: '100% Secure',
      description: 'Money-back guarantee',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      icon: Clock,
      title: 'Instant Delivery',
      description: '0-2 hours max',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Users,
      title: '15,000+ Customers',
      description: 'Trusted worldwide',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Always here to help',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Verified products',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      icon: CheckCircle,
      title: 'Secure Payment',
      description: 'Encrypted checkout',
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {badges.map((badge, index) => (
          <Card 
            key={index} 
            className="border-primary/20 bg-card/50 backdrop-blur hover:border-primary/40 transition-all hover:scale-105 cursor-pointer"
          >
            <CardContent className="p-4 text-center">
              <div className={`${badge.bgColor} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3`}>
                <badge.icon className={`h-8 w-8 ${badge.color}`} />
              </div>
              <h4 className="font-bold text-sm mb-1">{badge.title}</h4>
              <p className="text-xs text-muted-foreground">{badge.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
