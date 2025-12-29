import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import Link from "next/link";
import { PoetryEditor } from "@/components/editor/PoetryEditor";
import { DotBackground } from "@/components/backgrounds/DotBackground";

export default function Hero() {
  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden">
      <div className="max-w-(--breakpoint-xl) w-full mx-auto grid lg:grid-cols-2 gap-12 px-0 py-12 lg:py-0">
        <div className="my-auto">
          <Badge
            variant="secondary"
            className="rounded-full py-1 border-border"
            asChild
          >
            <p>
              ⚠️ Attention : Le comptage peut être imprecis{" "}
              <br className="block md:hidden" />
              pour les mots composés ou simples
            </p>
          </Badge>
          <h1 className="mt-6 max-w-[17ch] text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-semibold leading-[1.2]! tracking-[-0.035em]">
            Écrivez de la Poésie Parfaite en Français
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg text-foreground/80">
            Lyra Inspire vous accompagne pendant l’écriture grâce à un compteur
            de syllabes intelligent, fidèle aux règles classiques de la poésie
            française.
          </p>
          <div className="mt-12 flex items-center gap-4">
            <Button size="lg" className="rounded-full text-base">
              Commencer gratuitement <ArrowUpRight className="h-5! w-5!" />
            </Button>
          </div>
        </div>
        {/*<div className="w-full aspect-video lg:aspect-auto lg:w-[1000px] lg:h-[calc(100vh-4rem)] bg-accent rounded-xl" />*/}
        <PoetryEditor />
      </div>
    </div>
  );
}
