import HeroSection from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturesSection from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";


export default function Home() {
  return(
    <>
    <Navbar />
    <HeroSection />
    <Categories />
    <FeaturesSection />
    <Testimonials />
    <Pricing />
    <Footer />
    </>
  ) 

}

