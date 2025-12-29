import Navbar from "@/components/navbar";

import Hero from "@/components/hero";
import Features from "@/components/features";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import Faq from "@/components/faq";
import Blog from "@/components/blog";

import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <main className="min-h-screen w-full flex-col items-center justify-between py-32 px-16 bg-background sm:items-start">
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <Faq />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
