import { Button } from "@/components/ui/button"
import { ArrowRight, Tag, Truck, Shield } from "lucide-react"
import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8">
            {/* Badge */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
              <Tag className="h-4 w-4" />
              Up to 50% Off - Limited Time
            </div>

            {/* Heading */}
            <h1 className="text-balance text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
              Shop the Latest Trends
            </h1>

            {/* Subtext */}
            <p className="text-pretty text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl max-w-xl">
              Discover top deals, fast delivery, and quality products every day.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="h-14 px-8 text-base font-bold shadow-xl hover:shadow-2xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 border-2 bg-white dark:bg-slate-900 px-8 text-base font-semibold border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                View Deals
              </Button>
            </div>

            {/* Trust Features */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="flex flex-col items-start gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950">
                  <Truck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Free Shipping</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">On orders $50+</p>
                </div>
              </div>
              <div className="flex flex-col items-start gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-950">
                  <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Secure Pay</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">100% protected</p>
                </div>
              </div>
              <div className="flex flex-col items-start gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-950">
                  <svg
                    className="h-5 w-5 text-orange-600 dark:text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Easy Returns</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">30-day policy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="relative grid grid-cols-2 gap-4 lg:h-[600px]">
            {/* Main Large Image */}
            <div className="col-span-2 relative h-[350px] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/New_Arrival.jpg"
                alt="Latest fashion trends"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Small Product Cards */}
            <div className="relative h-[180px] overflow-hidden rounded-xl shadow-lg">
              <Image src="/stylish-sneakers-shoes-athletic-footwear.jpg" alt="Sneakers" fill className="object-cover" />
            </div>
            <div className="relative h-[180px] overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/elegant-accessories-watches-bags-jewelry.jpg"
                alt="Accessories"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-slate-200 dark:border-slate-800 pt-8 sm:grid-cols-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">10K+</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Products</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">50K+</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Happy Customers</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">100+</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Brands</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">4.9★</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Rating</p>
          </div>
        </div>
      </div>
    </section>
  )
}
