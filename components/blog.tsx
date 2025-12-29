import BlogComponent from "@/components/blog-component";
import { getCategorisedArticles } from "@/lib/articles";

const Blog = () => {
  const articles = getCategorisedArticles();
  return (
    <div
      className="min-h-screen flex justify-center items-center py-12 px-6"
      id="poems"
    >
      <div>
        <h2 className="text-5xl font-semibold text-center tracking-[-0.03em]">
          Mes Poèmes
        </h2>
        <p className="mt-2.5 text-xl text-center text-muted-foreground">
          Mes poèmes sont une expression de mon amour pour la nature et la vie.
        </p>
        <div className="pt-8">
          {articles !== null &&
            Object.keys(articles).map((article) => (
              <BlogComponent
                category={article}
                articles={articles[article]}
                key={article}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
