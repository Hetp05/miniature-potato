import Link from "next/link";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock1Icon } from "lucide-react";
import { Button } from "@/components/ui/button";

import type { ArticleItem } from "@/types";

interface Props {
  category: string;
  articles: ArticleItem[];
}

const BlogComponent = ({ category, articles }: Props) => {
  return (
    <div>
      {articles?.map((article, id) => (
        <Link
          href={`/blogs/${article.id}`}
          className="group hover:bg-muted/50 block rounded-md border p-6 my-4"
          key={id}
        >
          <div className="space-y-2">
            <h4 className="flex flex-col gap-3 text-lg font-semibold lg:text-xl">
              <Badge variant="outline">{article.category}</Badge>
              {article.title}
            </h4>
            <p className="text-muted-foreground mb-4 text-base dark:text-gray-300">
              {/*{article.description}*/} Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Sed euismod, nisl eget aliquam
              aliquet, nunc nisl aliquet nisl, eget aliquam nisl nisl eget nisl.
            </p>
          </div>
          <div className="text-muted-foreground mt-auto flex items-center justify-between text-sm">
            <time className="text-muted-foreground flex items-center gap-1 text-xs">
              <Clock1Icon className="size-3" />
              {article.date}
            </time>
            <span className="text-xs">
              {/*By {article.author*/}
              By Het
            </span>
          </div>
        </Link>
      ))}
      {/*<div className="text-center">
            <Button variant="outline">Load More</Button>
          </div>*/}
    </div>
  );
};

export default BlogComponent;
