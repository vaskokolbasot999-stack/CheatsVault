import { useState, useEffect } from 'react';
import { Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ViewersCounter() {
  const [viewers, setViewers] = useState(0);

  useEffect(() => {
    // Initial random viewers between 45-120
    setViewers(Math.floor(Math.random() * 76) + 45);

    // Update viewers every 5-10 seconds
    const interval = setInterval(() => {
      setViewers((prev) => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const newValue = prev + change;
        return Math.max(35, Math.min(150, newValue)); // Keep between 35-150
      });
    }, Math.random() * 5000 + 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-20 right-6 z-40">
      <Badge 
        variant="secondary" 
        className="gap-2 bg-background/95 backdrop-blur-sm border border-primary/20 shadow-lg px-4 py-2"
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <Eye className="h-4 w-4 text-primary" />
            <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full animate-pulse" />
          </div>
          <span className="text-sm font-semibold">{viewers} online now</span>
        </div>
      </Badge>
    </div>
  );
}
