import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { getArticleData } from "@/lib/articles";

export const dynamicParams = true; // true | false

const Article = async ({ params }: { params: Promise<{ slug: string }> }) => {
  // Await params to get the actual slug value
  const { slug } = await params;
  const articleData = await getArticleData(slug);

  return (
    <section className="min-h-screen w-full flex-col items-center justify-between py-6 px-16 bg-background sm:items-start">
      <main className="flex flex-row gap-5 justify-between mb-8">
        <Link
          href={"/"}
          className="flex flex-row gap-1 place-items-center hover:underline"
        >
          <ArrowLeftIcon className="w-7 h-7 pt-1" />
          <p>back to home</p>
        </Link>
        <p>{articleData.date.toString()}</p>
      </main>
      <article
        className="article"
        dangerouslySetInnerHTML={{ __html: articleData.contentHtml }}
      />
    </section>
  );
};

export default Article;
