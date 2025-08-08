import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  User, 
  Mail, 
  Lock, 
  CreditCard, 
  Star, 
  CheckCircle, 
  TrendingUp,
  ArrowRight,
  Shield,
  Users,
  Zap
} from "lucide-react";

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    plan: "",
    agreeToTerms: false
  });

  const plans = [
    {
      id: "free",
      name: "Free Trial",
      price: "$0",
      duration: "14 days",
      features: ["100 video analyses", "Basic analytics", "Email support"]
    },
    {
      id: "pro",
      name: "Pro",
      price: "$29",
      duration: "per month",
      features: ["Unlimited analyses", "Advanced analytics", "Priority support", "API access"]
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "$99",
      duration: "per month",
      features: ["Everything in Pro", "Custom integrations", "Dedicated support", "White-label options"]
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section with Form */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <div className="animate-slide-up">
                <Badge className="mb-6 bg-primary/20 text-primary border-primary/50 animate-glow-pulse">
                  <Star className="h-4 w-4 mr-2" />
                  Start Your Free Trial Today
                </Badge>
                
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  <span className="gradient-primary bg-clip-text text-transparent text-neon">
                    Join Thousands
                  </span>
                  <br />
                  <span className="gradient-secondary bg-clip-text text-transparent text-neon">
                    of Creators
                  </span>
                </h1>
                
                <p className="text-xl text-muted-foreground mb-8 max-w-xl">
                  Get instant access to powerful TikTok analytics, trending insights, 
                  and AI-powered content strategies that drive viral success.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>14-day free trial, no credit card required</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>Access to all premium features</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>Cancel anytime, no commitment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>24/7 customer support included</span>
                  </div>
                </div>

                {/* Social Proof */}
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-primary" />
                    <span>50K+ Active Users</span>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2 text-secondary" />
                    <span>10M+ Videos Analyzed</span>
                  </div>
                </div>
              </div>

              {/* Right Side - Sign Up Form */}
              <div className="animate-scale-in">
                <Card className="bg-card/50 backdrop-blur-sm border border-border/50 p-8 glow-primary-lg">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">Create Your Account</h2>
                    <p className="text-muted-foreground">
                      Start your journey to viral content success
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Field */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">
                        Full Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="name"
                          type="text"
                          placeholder="Enter your full name"
                          className="pl-10 bg-input border-border focus:border-primary transition-colors"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">
                        Email Address
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          className="pl-10 bg-input border-border focus:border-primary transition-colors"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium">
                        Password
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="password"
                          type="password"
                          placeholder="Create a secure password"
                          className="pl-10 bg-input border-border focus:border-primary transition-colors"
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* Plan Selection */}
                    <div className="space-y-2">
                      <Label htmlFor="plan" className="text-sm font-medium">
                        Choose Your Plan
                      </Label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground z-10" />
                        <Select value={formData.plan} onValueChange={(value) => handleInputChange("plan", value)}>
                          <SelectTrigger className="pl-10 bg-input border-border focus:border-primary">
                            <SelectValue placeholder="Select a plan" />
                          </SelectTrigger>
                          <SelectContent className="bg-popover border-border">
                            {plans.map((plan) => (
                              <SelectItem key={plan.id} value={plan.id} className="focus:bg-primary/10">
                                <div className="flex items-center justify-between w-full">
                                  <span className="font-medium">{plan.name}</span>
                                  <span className="text-sm text-muted-foreground ml-4">
                                    {plan.price}/{plan.duration}
                                  </span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Terms Checkbox */}
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="terms"
                        checked={formData.agreeToTerms}
                        onCheckedChange={(checked) => handleInputChange("agreeToTerms", !!checked)}
                        className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <div className="grid gap-1.5 leading-none">
                        <Label
                          htmlFor="terms"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          I agree to the Terms of Service and Privacy Policy
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          By creating an account, you agree to our{" "}
                          <Link to="/terms" className="text-primary hover:underline">
                            Terms of Service
                          </Link>{" "}
                          and{" "}
                          <Link to="/privacy" className="text-primary hover:underline">
                            Privacy Policy
                          </Link>
                        </p>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full gradient-primary btn-glow text-lg py-3"
                      disabled={!formData.agreeToTerms}
                    >
                      <Zap className="h-5 w-5 mr-2" />
                      Start Free Trial
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>

                    {/* Sign In Link */}
                    <div className="text-center text-sm text-muted-foreground">
                      Already have an account?{" "}
                      <Link to="/signin" className="text-primary hover:underline font-medium">
                        Sign in here
                      </Link>
                    </div>
                  </form>

                  {/* Security Badge */}
                  <div className="flex items-center justify-center space-x-2 mt-6 pt-6 border-t border-border/50">
                    <Shield className="h-4 w-4 text-accent" />
                    <span className="text-xs text-muted-foreground">
                      Your data is secure and encrypted
                    </span>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Comparison Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="gradient-primary bg-clip-text text-transparent">
                Choose Your Perfect Plan
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start with our free trial and upgrade anytime to unlock more powerful features
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <Card key={plan.id} className="bg-card border border-border p-6 h-full relative video-card">
                {plan.id === "pro" && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-primary">{plan.price}</span>
                    <span className="text-muted-foreground ml-1">/{plan.duration}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${plan.id === "pro" ? "gradient-primary" : "variant-outline"} btn-glow`}
                  variant={plan.id === "pro" ? "default" : "outline"}
                >
                  {plan.id === "free" ? "Start Free Trial" : "Choose Plan"}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SignUp;