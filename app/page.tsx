import Navbar from "@/components/navbar";

import Hero from "@/components/hero";
import Features from "@/components/features";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import Faq from "@/components/faq";

import Footer from "@/components/footer";

import ArticleItemList from "@/components/ArticleListItem";
import { getCategorisedArticles } from "@/lib/articles";

export default function Home() {
  const articles = getCategorisedArticles();
  return (
    <div className="">
      <Navbar />
      <main className="min-h-screen w-full flex-col items-center justify-between py-32 px-16 bg-background sm:items-start">
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <Faq />
        <section className="md:grid md:grid-cols-2 flex flex-col gap-10">
          {articles !== null &&
            Object.keys(articles).map((article) => (
              <ArticleItemList
                category={article}
                articles={articles[article]}
                key={article}
              />
            ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
