import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Gift, DollarSign, Shield, Check, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export default function ServicesPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    game: "",
    itemName: "",
    telegram: "",
    additionalInfo: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted!",
      description: "We'll contact you on Telegram shortly with a quote.",
    });
    setFormData({ game: "", itemName: "", telegram: "", additionalInfo: "" });
  };

  return (
    <div className="min-h-screen w-full bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold">
            Premium{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Services
            </span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Enhance your gaming experience with our professional services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Custom Gifting */}
          <Card className="border-border/50 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Gift className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Custom Gifting</CardTitle>
              <CardDescription>
                Request any in-game item and we'll deliver it to your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  Any game, any item
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  Fast delivery
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  Competitive pricing
                </li>
              </ul>
              <Button className="w-full mt-4 bg-gradient-to-r from-primary to-secondary" asChild>
                <a href="#" className="flex items-center justify-center gap-2">
                  <Send className="h-4 w-4" />
                  Contact on Telegram
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Cheap In-game Currency Method */}
          <Card className="border-border/50 hover:border-secondary/50 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-secondary" />
              </div>
              <CardTitle>Cheap In-game Currency Method</CardTitle>
              <CardDescription>
                Get discounted in-game currency for all supported games
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  Up to 30% discount
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  All games supported
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  Instant delivery
                </li>
              </ul>
              <Button className="w-full mt-4 bg-gradient-to-r from-secondary to-accent" asChild>
                <a href="#" className="flex items-center justify-center gap-2">
                  <Send className="h-4 w-4" />
                  Contact on Telegram
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* HWID Spoofer */}
          <Card className="border-border/50 hover:border-accent/50 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>HWID Spoofer</CardTitle>
              <CardDescription>
                Universal hardware ID spoofer for unban services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  Works on all games
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  Easy to use
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  24/7 support
                </li>
              </ul>
              <div className="space-y-3 mt-6">
                <div className="text-sm font-semibold text-foreground mb-2">Select Duration:</div>
                <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 border-0 shadow-lg font-semibold justify-between">
                  <span>15 Days</span>
                  <span className="text-lg">$20</span>
                </Button>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0 shadow-lg font-semibold justify-between">
                  <span>60 Days</span>
                  <span className="text-lg">$50</span>
                </Button>
                <Button className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 border-0 shadow-lg font-semibold justify-between relative">
                  <span>Lifetime</span>
                  <span className="text-lg">$80</span>
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">BEST</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Custom Gifting Form */}
        <Card className="max-w-3xl mx-auto border-border/50">
          <CardHeader>
            <CardTitle className="text-2xl">Request Custom Gifting</CardTitle>
            <CardDescription>
              Fill out the form below and we'll contact you on Telegram with a quote within 24 hours
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="game">Game *</Label>
                  <Select
                    value={formData.game}
                    onValueChange={(value) =>
                      setFormData({ ...formData, game: value })
                    }
                    required
                  >
                    <SelectTrigger id="game">
                      <SelectValue placeholder="Select a game" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cs2">CS2</SelectItem>
                      <SelectItem value="fortnite">Fortnite</SelectItem>
                      <SelectItem value="valorant">Valorant</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telegram">Telegram Username *</Label>
                  <Input
                    id="telegram"
                    type="text"
                    placeholder="@yourusername"
                    value={formData.telegram}
                    onChange={(e) =>
                      setFormData({ ...formData, telegram: e.target.value })
                    }
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    We'll contact you here with pricing and details
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="itemName">Item Name *</Label>
                <Input
                  id="itemName"
                  placeholder="e.g., Dragon Lore AWP, Renegade Raider Skin"
                  value={formData.itemName}
                  onChange={(e) =>
                    setFormData({ ...formData, itemName: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Information</Label>
                <Textarea
                  id="additionalInfo"
                  placeholder="Any specific requirements or details..."
                  rows={4}
                  value={formData.additionalInfo}
                  onChange={(e) =>
                    setFormData({ ...formData, additionalInfo: e.target.value })
                  }
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                size="lg"
              >
                Submit Request
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">24/7</div>
            <p className="text-sm text-muted-foreground">Customer Support</p>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-secondary">10k+</div>
            <p className="text-sm text-muted-foreground">Happy Customers</p>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-accent">100%</div>
            <p className="text-sm text-muted-foreground">Secure Transactions</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
