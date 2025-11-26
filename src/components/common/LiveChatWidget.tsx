import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, X, Send } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const FAQ_RESPONSES: Record<string, string> = {
  'price|cost|how much': 'Our prices vary by product. Accounts range from $19.99 to $249.99, cheats from $29.99 to $149.99. Check our products page for detailed pricing!',
  'delivery|how long|when': 'Most products are delivered instantly after payment. Accounts and cheats are typically delivered within 5-15 minutes.',
  'refund|warranty|return': 'Limited Access accounts come with a 7-day warranty. Full Access accounts are non-refundable once delivered. Contact us within the warranty period for issues.',
  'payment|pay|checkout|crypto|bitcoin|eth|sol|skrill': 'We accept Credit/Debit Cards, Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and Skrill. All payments are processed securely. Need help with crypto? Contact us on Telegram!',
  'account|access': 'We offer Full Access (includes email, changeable info) and Limited Access (7-day warranty, no email) accounts.',
  'cheat|hack|esp|aimbot': 'We offer undetected cheats for CS2, Fortnite, and Valorant. All cheats include regular updates and support.',
  'support|help|contact': 'For immediate support, message us on Telegram (link coming soon). You can also use this AI assistant for quick answers!',
  'safe|secure|ban': 'All our cheats are regularly updated to remain undetected. We also offer HWID Spoofers for additional security.',
  'game|cs2|fortnite|valorant|gta': 'We support CS2, Fortnite, Valorant, and GTA V/FiveM with accounts, cheats, and services for each game.',
};

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I\'m your AI assistant. Ask me anything about our products, pricing, delivery, or services!',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [keywords, response] of Object.entries(FAQ_RESPONSES)) {
      const keywordList = keywords.split('|');
      if (keywordList.some(keyword => lowerMessage.includes(keyword))) {
        return response;
      }
    }
    
    return 'I\'m here to help! You can ask me about pricing, delivery times, refund policies, account types, cheats, or any of our services. For complex inquiries, please contact us on Telegram (link coming soon).';
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    const userQuery = inputMessage;
    setInputMessage('');

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(userQuery),
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 500);
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="fixed bottom-6 right-6 rounded-full h-16 w-16 shadow-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 z-50 flex items-center justify-center"
        >
          <Bot className="h-7 w-7 text-white" />
        </Button>
      )}

      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-2xl z-50 flex flex-col border-purple-500/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b bg-gradient-to-r from-purple-600/10 to-blue-600/10">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg">AI Support</CardTitle>
                <p className="text-xs text-muted-foreground">Always here to help</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-0">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-gradient-to-r from-purple-600/10 to-blue-600/10 border border-purple-500/20'
                      }`}
                    >
                      {message.sender === 'ai' && (
                        <div className="flex items-center gap-2 mb-1">
                          <Bot className="h-4 w-4 text-purple-600" />
                          <span className="text-xs font-semibold text-purple-600">AI Assistant</span>
                        </div>
                      )}
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <form
              onSubmit={handleSendMessage}
              className="p-4 border-t flex gap-2"
            >
              <Input
                placeholder="Ask me anything..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
              />
              <Button type="submit" size="icon" className="bg-gradient-to-r from-purple-600 to-blue-600">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </>
  );
}
