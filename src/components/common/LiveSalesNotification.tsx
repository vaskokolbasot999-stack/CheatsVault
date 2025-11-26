import { useState, useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface Sale {
  name: string;
  product: string;
  location: string;
  time: string;
}

const mockSales: Sale[] = [
  { name: 'John D.', product: 'CS2 Premier Account', location: 'United States', time: '2 minutes ago' },
  { name: 'Alex M.', product: 'Fortnite OG Account', location: 'United Kingdom', time: '5 minutes ago' },
  { name: 'Sarah K.', product: 'Valorant Radiant Account', location: 'Canada', time: '8 minutes ago' },
  { name: 'Mike R.', product: 'CS2 Legit Cheat', location: 'Germany', time: '12 minutes ago' },
  { name: 'David P.', product: 'HWID Spoofer', location: 'France', time: '18 minutes ago' },
  { name: 'Chris B.', product: 'V-Bucks 5000', location: 'Netherlands', time: '22 minutes ago' },
  { name: 'Lisa W.', product: 'Steam Gift Card $50', location: 'Sweden', time: '25 minutes ago' },
  { name: 'Tom H.', product: 'FiveM Modded Account', location: 'Spain', time: '28 minutes ago' },
];

export default function LiveSalesNotification() {
  const [visible, setVisible] = useState(false);
  const [currentSale, setCurrentSale] = useState<Sale | null>(null);

  useEffect(() => {
    const showNotification = () => {
      const randomSale = mockSales[Math.floor(Math.random() * mockSales.length)];
      setCurrentSale(randomSale);
      setVisible(true);

      setTimeout(() => {
        setVisible(false);
      }, 5000);
    };

    // Show first notification after 3 seconds
    const initialTimeout = setTimeout(showNotification, 3000);

    // Show subsequent notifications every 15-25 seconds
    const interval = setInterval(() => {
      showNotification();
    }, Math.random() * 10000 + 15000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  if (!visible || !currentSale) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 animate-in slide-in-from-left duration-500">
      <Card className="border-primary/30 bg-card/95 backdrop-blur-lg shadow-2xl max-w-sm">
        <div className="p-4 flex items-start gap-3">
          <div className="bg-primary/20 p-2 rounded-full">
            <ShoppingBag className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm mb-1">
              {currentSale.name} from {currentSale.location}
            </p>
            <p className="text-xs text-muted-foreground mb-1">
              Just purchased: <span className="text-foreground">{currentSale.product}</span>
            </p>
            <p className="text-xs text-muted-foreground">{currentSale.time}</p>
          </div>
          <button
            onClick={() => setVisible(false)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </Card>
    </div>
  );
}
