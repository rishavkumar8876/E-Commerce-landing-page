import { Star } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    name: "Sarah Kumari",
    review:
      "Amazing quality and fast shipping! I ordered multiple items and everything arrived perfectly packaged. Will definitely shop here again.",
    avatar: "/professional-woman-diverse.png",
    rating: 5,
  },
  {
    id: 2,
    name: "Amit Kumar",
    review:
      "Best online shopping experience I've had. Great prices, excellent customer service, and the products exceeded my expectations.",
    avatar: "/man1_image.jpg",
    rating: 4,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    review:
      "Love this store! Easy to navigate, secure checkout, and my order arrived earlier than expected. Highly recommend to everyone.",
    avatar: "/happy-woman.jpg",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">What Our Customers Say</h2>
          <p className="text-muted-foreground text-lg">Real reviews from real shoppers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-background rounded-xl border shadow-sm p-6 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-muted">
                  <Image
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">"{testimonial.review}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
