import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  BookCheck,
  ChartPie,
  FolderSync,
  Goal,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: ChartPie,
    title: "Analyse Instantanée",
    description:
      "Obtenez un retour immédiat pendant l’écriture. Chaque vers est analysé en temps réel pour vous aider à ajuster syllabes.",
  },
  // {
  //   icon: Users,
  //   title: "Fluidité Naturelle",
  //   description:
  //     "Un poème bien rythmé se lit et s’écoute naturellement. Lyre vous aide à créer des vers clairs, équilibrés et agréables à entendre.",
  // },
  {
    icon: FolderSync,
    title: "Laissez les règles travailler pour vous",
    description: "Plus besoin de compter manuellement ou de douter.",
  },
  {
    icon: Zap,
    title: "Progressez plus vite",
    description:
      "Que vous soyez étudiant, enseignant ou passionné, développez votre maîtrise de la poésie française plus rapidement, avec confiance.",
  },
];

const Features = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      id="features"
    >
      <div className="max-w-(--breakpoint-lg) w-full py-10 px-6">
        <h2 className="text-5xl font-semibold text-center tracking-[-0.03em]">
          Structure & Rythme
        </h2>
        <p className="mt-2.5 text-xl text-center text-muted-foreground">
          Renforcez la structure de vos vers en respectant le rythme, les coupes
          et les règles fondamentales de la versification française.
        </p>
        <div className="mt-10 w-full mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="flex flex-col border rounded-xl overflow-hidden shadow-none pb-0"
            >
              <CardHeader>
                <feature.icon />
                <h4 className="mt-3! text-xl font-semibold tracking-tight">
                  {feature.title}
                </h4>
                <p className="mt-1 text-muted-foreground text-[17px]">
                  {feature.description}
                </p>
              </CardHeader>
              {/*<CardContent className="mt-auto px-0 pb-0">
                <div className="bg-muted h-40 ml-6 rounded-tl-xl" />
              </CardContent>*/}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
