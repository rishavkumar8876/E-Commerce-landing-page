import { Truck, Shield, DollarSign } from "lucide-react"

export default function FeaturesSection() {
  const features = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Get your orders delivered quickly to your doorstep with our express shipping options.",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description:
        "Shop with confidence knowing your payment information is protected with industry-standard encryption.",
    },
    {
      icon: DollarSign,
      title: "Best Prices",
      description: "Enjoy competitive prices and exclusive deals on all your favorite products every day.",
    },
  ]

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Why Shop With Us?</h2>
          <p className="text-muted-foreground text-lg">Experience the best online shopping with unbeatable benefits</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="bg-card border border-border rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
