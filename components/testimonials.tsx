import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ComponentProps } from "react";

const testimonials = [
  {
    id: 1,
    name: "georgesoflydda",
    designation: "Software Engineer",
    company: "TechCorp",
    testimonial:
      "Génial! Moi j'en aurai eu besoin il y a deux ans, je voulais écrire quelques alexandrin. Gros échec, j'ai pas réussi a bien compter les syllabes..",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "HumongousShard",
    designation: "Data Analyst",
    company: "InsightTech",
    testimonial:
      "Merci pour ce bel outil \n Je vais pouvoir mettre de l’ordre dans les vers qui me servent de journal et frimer quand je ponds un alexandrin !",
    avatar: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    id: 3,
    name: "Suspicious-Fault-933",
    designation: "UX Designer",
    company: "DesignPro",
    testimonial: "Une app poétique",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  // {
  //   id: 4,
  //   name: "GuilouDev",
  //   designation: "Marketing Specialist",
  //   company: "BrandBoost",
  //   testimonial: "Merci pour ce projet et cette si belle présentation ❤️",
  //   avatar: "https://randomuser.me/api/portraits/women/4.jpg",
  // },
  // {
  //   id: 5,
  //   name: "Daniel Martinez",
  //   designation: "Full-Stack Developer",
  //   company: "CodeCrafters",
  //   testimonial:
  //     "The best investment we've made! The support team is also super responsive and helpful.",
  //   avatar: "https://randomuser.me/api/portraits/men/5.jpg",
  // },
  // {
  //   id: 6,
  //   name: "Jane Smith",
  //   designation: "Product Manager",
  //   company: "InnovateX",
  //   testimonial:
  //     "The user experience is top-notch! The interface is clean, intuitive, and easy to navigate.",
  //   avatar: "https://randomuser.me/api/portraits/women/2.jpg",
  // },
];

const Testimonials = () => (
  <div
    className="min-h-screen flex justify-center items-center py-12 px-6"
    id="reviews"
  >
    <div>
      <h2 className="text-5xl font-semibold text-center tracking-[-0.03em]">
        Avis
      </h2>
      <p className="mt-2.5 text-xl text-center text-muted-foreground">
        Ce que nos utilisateurs disent sur{" "}
        <Link href="https://www.reddit.com/r/developpeurs/comments/1pkxtno/jai_cr%C3%A9%C3%A9_un_saas_pour_un_march%C3%A9_de_3_personnes_en/">
          Reddit
        </Link>
      </p>
      <div className="mt-14 max-w-(--breakpoint-xl) mx-auto columns-1 md:columns-2 lg:columns-3 gap-8">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="mb-8 bg-accent rounded-xl p-6 break-inside-avoid"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="size-10">
                  <AvatarFallback className="text-xl font-medium bg-primary text-primary-foreground">
                    {testimonial.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  {/*<p className="text-sm text-gray-500">
                    {testimonial.designation}
                  </p>*/}
                </div>
              </div>
              {/*<Button variant="ghost" size="icon" asChild>
                <Link href="#" target="_blank">
                  <TwitterLogo className="w-4 h-4" />
                </Link>
              </Button>*/}
            </div>
            <p className="mt-5 text-[17px]">{testimonial.testimonial}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const TwitterLogo = (props: ComponentProps<"svg">) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <title>X</title>
    <path
      fill="currentColor"
      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
    />
  </svg>
);

export default Testimonials;
