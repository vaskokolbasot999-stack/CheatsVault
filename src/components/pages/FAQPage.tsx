import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';

const faqs = [
  {
    question: 'How does the account delivery work?',
    answer:
      'After completing your purchase, you will receive an email with the account credentials within minutes. For Full Access accounts, you will receive both the account login and email access. For Game Access Only accounts, you will receive the game login only.',
  },
  {
    question: 'What is the difference between Full Access and Game Access Only?',
    answer:
      'Full Access accounts include email access and allow you to change all account information. Game Access Only accounts provide game access only with a 7-day warranty but do not include email access.',
  },
  {
    question: 'Are the cheats undetected?',
    answer:
      'We regularly update our cheats to maintain undetected status. However, no cheat is 100% undetectable. We recommend using cheats responsibly and following our usage guidelines to minimize detection risk.',
  },
  {
    question: 'What is your refund policy?',
    answer:
      'Game Access Only accounts come with a 7-day warranty. If you experience any issues within this period, contact our support team. Full Access accounts are non-refundable once credentials are delivered. Cheats and services have specific refund policies listed on their product pages.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Most products are delivered instantly after payment confirmation. In rare cases, manual verification may be required, which can take up to 24 hours. You will receive an email notification once your order is ready.',
  },
  {
    question: 'Is my payment information secure?',
    answer:
      'Yes, we use industry-standard encryption and secure payment processors to protect your financial information. We never store your complete payment details on our servers.',
  },
  {
    question: 'Can I request a specific account or item?',
    answer:
      'Yes! Use our Custom Gifting service to request any specific in-game item or account specification. Fill out the request form, and our team will provide you with a quote within 24 hours.',
  },
  {
    question: 'What games do you support?',
    answer:
      'We currently support CS2, Fortnite, and Valorant. We offer accounts, cheats, and services for all these games. Check our product pages for the latest offerings.',
  },
  {
    question: 'Do you offer customer support?',
    answer:
      'Yes, we provide 24/7 customer support via email and live chat. Our team is always ready to help with any questions or issues you may have.',
  },
  {
    question: 'How does the HWID Spoofer work?',
    answer:
      'Our Universal HWID Spoofer changes your hardware identifiers to bypass hardware bans. It works with all supported games and is easy to use. Detailed instructions are provided after purchase.',
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl font-bold">
              Frequently Asked{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Questions
              </span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Find answers to common questions about our products and services
            </p>
          </div>

          <Card className="border-border/50">
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Still have questions? We're here to help!
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="mailto:support@gamevault.com"
                className="text-primary hover:underline"
              >
                support@cheatsvault.store
              </a>
              <span className="text-muted-foreground">|</span>
              <a href="#" className="text-primary hover:underline">
                Live Chat
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
