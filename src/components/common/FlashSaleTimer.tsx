import { useState, useEffect } from 'react';
import { Clock, Flame, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface FlashSaleTimerProps {
  discount?: number;
}

export default function FlashSaleTimer({ discount = 20 }: FlashSaleTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set end time to 4 hours from now
    const endTime = new Date().getTime() + 4 * 60 * 60 * 1000;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-32 right-6 z-40 w-72">
      <Card className="border-2 border-orange-500/50 bg-gradient-to-br from-orange-500/20 via-red-500/20 to-pink-500/20 backdrop-blur-sm shadow-2xl shadow-orange-500/20">
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Flame className="h-6 w-6 text-orange-500 animate-pulse" />
                <Zap className="h-3 w-3 text-yellow-400 absolute -top-1 -right-1" />
              </div>
              <div>
                <p className="font-bold text-lg text-orange-500">⚡ FLASH SALE</p>
                <p className="text-xs text-muted-foreground">Get {discount}% OFF all products!</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 bg-background/50 rounded-lg p-3">
              <Clock className="h-5 w-5 text-orange-500" />
              <div className="flex gap-1 font-mono text-lg font-bold">
                <div className="flex flex-col items-center">
                  <span className="bg-gradient-to-br from-orange-500 to-red-500 text-white px-3 py-2 rounded-lg shadow-lg">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-muted-foreground mt-1">HRS</span>
                </div>
                <span className="text-2xl text-orange-500 mx-1">:</span>
                <div className="flex flex-col items-center">
                  <span className="bg-gradient-to-br from-orange-500 to-red-500 text-white px-3 py-2 rounded-lg shadow-lg">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-muted-foreground mt-1">MIN</span>
                </div>
                <span className="text-2xl text-orange-500 mx-1">:</span>
                <div className="flex flex-col items-center">
                  <span className="bg-gradient-to-br from-orange-500 to-red-500 text-white px-3 py-2 rounded-lg shadow-lg">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-muted-foreground mt-1">SEC</span>
                </div>
              </div>
            </div>

            <Button 
              asChild 
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 font-bold shadow-lg"
            >
              <Link to="/products">
                Shop Now <Zap className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
