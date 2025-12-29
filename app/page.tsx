import Navbar from "@/components/navbar";

import Hero from "@/components/hero";
import Features from "@/components/features";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import Faq from "@/components/faq";
import Blog from "@/components/blog";

import Footer from "@/components/footer";
import { DotBackground } from "@/components/backgrounds/DotBackground";

export default function Home() {
  return (
    <div>
      <Navbar />
      <DotBackground />
      <main className="min-h-screen w-full flex-col items-center justify-between py-32 px-16 bg-background sm:items-start">
        <Hero />

        <Features />
        <Blog />
        <Pricing />
        <Testimonials />
        {/*<Faq />*/}
      </main>
      <Footer />
    </div>
  );
}
