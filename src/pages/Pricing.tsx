import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card3D } from "@/components/ui/3d-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Check, Star, Zap, Crown, TrendingUp } from "lucide-react";

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Free Trial",
      icon: TrendingUp,
      description: "Perfect for individual creators and small businesses",
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: [
        "100 video analyses",
        "Basic analytics",
        "Email support"
      ],
      popular: false,
      gradient: "from-primary/20 to-secondary/20"
    },
    {
      name: "Pro",
      icon: Zap,
      description: "Ideal for agencies and growing businesses",
      monthlyPrice: 29,
      yearlyPrice: 290,
      features: [
        "Unlimited analyses",
        "Advanced analytics",
        "Priority support",
        "API access"
      ],
      popular: true,
      gradient: "from-secondary/20 to-accent/20"
    },
    {
      name: "Enterprise",
      icon: Crown,
      description: "Enterprise solution for large organizations",
      monthlyPrice: 99,
      yearlyPrice: 990,
      features: [
        "Everything in Pro",
        "Custom integrations",
        "Dedicated support",
        "White-label options"
      ],
      popular: false,
      gradient: "from-accent/20 to-primary/20"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 gradient-glow opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold gradient-primary bg-clip-text text-transparent mb-6 animate-slide-up">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
              Choose the perfect plan for your TikTok analytics needs. No hidden fees, cancel anytime.
            </p>
            
            {/* Yearly Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-12 animate-scale-in">
              <span className={`text-sm font-medium ${!isYearly ? 'text-primary' : 'text-muted-foreground'}`}>
                Monthly
              </span>
              <Switch
                checked={isYearly}
                onCheckedChange={setIsYearly}
                className="data-[state=checked]:bg-primary"
              />
              <span className={`text-sm font-medium ${isYearly ? 'text-primary' : 'text-muted-foreground'}`}>
                Yearly
              </span>
              <Badge className="bg-accent/20 text-accent border-accent/50">
                Save 17%
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card3D key={plan.name} className="h-full">
                <div className={`relative h-full bg-card rounded-xl border-2 transition-all duration-300 hover:border-primary/50 ${
                  plan.popular ? 'border-primary/50 shadow-lg glow-primary' : 'border-border'
                }`}>
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                      <Badge className="bg-primary text-primary-foreground px-6 py-1 text-sm font-medium glow-primary">
                        <Star className="h-4 w-4 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-50`}></div>
                  
                  <div className="relative p-8 h-full flex flex-col pt-14">
                    {/* Plan Header */}
                     <div className="text-center mb-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-xl mb-4 glow-primary shadow-[0_0_40px_hsl(var(--primary)/0.5)]">
                        <plan.icon className="h-8 w-8 text-white drop-shadow-lg" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <p className="text-muted-foreground text-sm">{plan.description}</p>
                    </div>

                    {/* Pricing */}
                    <div className="text-center mb-8">
                      {plan.name === 'Free Trial' ? (
                        <div>
                          <span className="text-5xl font-bold text-primary">$0</span>
                          <span className="text-muted-foreground ml-2">for 14 days</span>
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-baseline justify-center">
                            <span className="text-5xl font-bold text-primary">
                              ${isYearly ? Math.floor(plan.yearlyPrice / 12) : plan.monthlyPrice}
                            </span>
                            <span className="text-muted-foreground ml-2">/month</span>
                          </div>
                          {isYearly && (
                            <div className="text-sm text-muted-foreground mt-2">
                              Billed annually (${plan.yearlyPrice}/year)
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Features */}
                    <div className="flex-1 mb-8">
                      <ul className="space-y-4">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start">
                            <Check className="h-5 w-5 text-accent shrink-0 mt-0.5 mr-3" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto">
                      {/* CTA Button */}
                      <Button
                        className={`w-full btn-glow ${
                          plan.popular
                            ? 'gradient-primary text-primary-foreground'
                            : 'bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                        }`}
                        size="lg"
                      >
                        {plan.name === 'Free Trial' ? 'Start Free Trial' : 'Choose Plan'}
                      </Button>

                      {/* Additional Info */}
                      <p className="text-xs text-center text-muted-foreground mt-4">
                        {plan.name === 'Free Trial' ? '14-day free trial • No credit card required' : 'No setup fees • Cancel anytime'}
                      </p>
                    </div>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>

          {/* Enterprise CTA */}
          <div className="max-w-4xl mx-auto mt-16 text-center">
            <div className="bg-gradient-accent rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold mb-4">Need a Custom Solution?</h3>
              <p className="text-muted-foreground mb-6">
                Enterprise customers with specific requirements can get a tailored plan with custom features, 
                dedicated support, and volume discounts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" size="lg" className="btn-glow">
                  Contact Sales
                </Button>
                <Button size="lg" className="gradient-primary btn-glow">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-4xl mx-auto mt-20">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Can I change my plan anytime?</h4>
                  <p className="text-muted-foreground text-sm">
                    Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Is there a free trial?</h4>
                  <p className="text-muted-foreground text-sm">
                    All plans come with a 14-day free trial. No credit card required to start.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">What payment methods do you accept?</h4>
                  <p className="text-muted-foreground text-sm">
                    We accept all major credit cards, PayPal, and wire transfers for enterprise customers.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Can I cancel anytime?</h4>
                  <p className="text-muted-foreground text-sm">
                    Yes, you can cancel your subscription at any time. No cancellation fees or penalties.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Do you offer refunds?</h4>
                  <p className="text-muted-foreground text-sm">
                    We offer a 30-day money-back guarantee if you're not satisfied with our service.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Is my data secure?</h4>
                  <p className="text-muted-foreground text-sm">
                    Yes, we use enterprise-grade security and encryption to protect your data and analytics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;