import Image from "next/image"
import Link from "next/link"

const categories = [
  {
    title: "Electronics",
    image: "/box1_image.jpg",
    href: "/category/clothing",
  },
  {
    title: "Clothing",
    image: "/box2_image.jpg",
    href: "/category/electronics",
  },
  {
    title: "Beauty",
    image: "/beauty-cosmetics-makeup-products.jpg",
    href: "/category/beauty",
  },
  {
    title: "Home & Furniture",
    image: "/box3_image.jpg",
    href: "/category/home-furniture",
  },
  {
    title: "Health & Personal Care",
    image: "/health_image.jpg",
    href: "/category/health",
  },
  {
    title: "Toys",
    image: "/colorful-toys-for-kids.jpg",
    href: "/category/toys",
  },
  {
    title: "Pet Care",
    image: "/box5_image.jpg",
    href: "/category/pet-care",
  },
  {
    title: "Accessories",
    image: "/fashion-accessories-bags-watches.jpg",
    href: "/category/accessories",
  },
]

export default function ProductCategories() {
  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-[#E3E6E6]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-3">Shop by Category</h2>
          <p className="text-muted-foreground text-lg">Browse through our wide range of products</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link key={category.title} href={category.href} className="group">
              <div className="relative bg-card border border-border rounded-xl p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="relative aspect-square mb-3 overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-center font-semibold text-sm md:text-base text-foreground">{category.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
