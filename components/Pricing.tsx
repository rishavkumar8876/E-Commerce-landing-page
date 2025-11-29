import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function Pricing() {
  const plans = [
    {
      name: "Basic Shopper",
      price: "Free",
      period: "",
      features: [
        "Access to all products",
        "Standard delivery",
        "Email support",
        "Basic order tracking",
        "Secure checkout",
      ],
      buttonText: "Get Started",
      buttonVariant: "outline" as const,
      popular: false,
    },
    {
      name: "TrendMart Plus",
      price: "$9.99",
      period: "/month",
      features: [
        "Free express shipping",
        "Early access to sales",
        "Priority customer support",
        "Exclusive member discounts",
        "Extended return policy",
      ],
      buttonText: "Subscribe Now",
      buttonVariant: "default" as const,
      popular: true,
    },
    {
      name: "TrendMart Seller",
      price: "$29.99",
      period: "/month",
      features: [
        "Sell on TrendMart platform",
        "Advanced analytics dashboard",
        "Marketing tools & promotions",
        "Dedicated account manager",
        "Zero commission fees",
      ],
      buttonText: "Start Selling",
      buttonVariant: "default" as const,
      popular: false,
    },
  ]

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Plan</h2>
          <p className="text-muted-foreground text-lg">Select the perfect membership for your shopping needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-lg border-2 bg-card p-8 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 ${
                plan.popular ? "border-primary" : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button variant={plan.buttonVariant} className="w-full" size="lg">
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
