import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Shield } from "lucide-react";

export default function RefundPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 bg-background">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Refund Policy
          </CardTitle>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert className="border-accent/50 bg-accent/10">
            <Shield className="h-4 w-4 text-accent" />
            <AlertDescription>
              We stand behind the quality of our products. Please read our refund policy carefully 
              to understand your rights and our commitments.
            </AlertDescription>
          </Alert>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Account Refund Policy</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-primary mb-2">Limited Access Accounts</h3>
                <p className="text-muted-foreground">
                  Limited Access accounts come with a <strong>7-day warranty</strong>. If you experience 
                  any issues with the account within 7 days of purchase, you can request a replacement 
                  or refund. Issues covered include:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4 mt-2">
                  <li>Account credentials not working</li>
                  <li>Account banned or suspended (not due to user actions)</li>
                  <li>Account details not matching description</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-primary mb-2">Full Access Accounts</h3>
                <p className="text-muted-foreground">
                  Full Access accounts include email access and full control. These accounts are 
                  <strong> non-refundable once delivered</strong>, as you have complete control over 
                  the account. We ensure all Full Access accounts are verified before delivery.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Cheat Software Refund Policy</h2>
            <p className="text-muted-foreground mb-3">
              Cheat software purchases are eligible for refund within <strong>24 hours</strong> if:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
              <li>The software fails to work as described</li>
              <li>Technical issues prevent proper functionality</li>
              <li>The cheat is detected and results in a ban within 24 hours (with proof)</li>
            </ul>
            <p className="text-muted-foreground mt-3">
              Refunds are <strong>not available</strong> if the software was used improperly or if 
              you violated the game's terms of service in ways unrelated to our product.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Service Refund Policy</h2>
            <p className="text-muted-foreground">
              Services such as gifting and currency exchange are <strong>non-refundable</strong> once 
              completed. If there's an issue with service delivery, please contact support within 
              48 hours for assistance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">How to Request a Refund</h2>
            <ol className="list-decimal list-inside text-muted-foreground space-y-2 ml-4">
              <li>Contact our support team via email at support@cheatsvault.store or Telegram</li>
              <li>Provide your order number and detailed description of the issue</li>
              <li>Include any relevant screenshots or evidence</li>
              <li>Our team will review your request within 24-48 hours</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Refund Processing</h2>
            <p className="text-muted-foreground">
              Approved refunds will be processed within 5-7 business days to your original payment 
              method. Cryptocurrency refunds may take longer depending on network conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Contact Support</h2>
            <p className="text-muted-foreground">
              For any questions about our refund policy or to request a refund, please contact us at 
              support@cheatsvault.store or through our Telegram support channel.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
