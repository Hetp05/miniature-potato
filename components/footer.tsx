import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Mail, TwitterIcon } from "lucide-react";
import Link from "next/link";
import { Logo } from "./logo";
import Image from "next/image";

const footerLinks = [
  {
    title: "Accueil",
    href: "/",
  },
  {
    title: "Fonctionnalités",
    href: "/#poems",
  },
  {
    title: "Mes Poèmes",
    href: "/#pricing",
  },
  {
    title: "Avis",
    href: "/#reviews",
  },
  // {
  //   title: "Questions",
  //   href: "/#faq",
  // },
  // {
  //   title: "Privacy",
  //   href: "#",
  // },
];

const Footer = () => {
  return (
    <div className="flex flex-col">
      <footer className="border-t">
        <div className="max-w-(--breakpoint-xl) mx-auto">
          <div className="py-12 flex flex-col sm:flex-row items-start justify-between gap-x-8 gap-y-10 px-12 xl:px-0">
            <div>
              {/* Logo */}
              <Logo />

              <ul className="mt-6 flex items-center gap-4 flex-wrap">
                {footerLinks.map(({ title, href }) => (
                  <li key={title}>
                    <Link
                      href={href}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subscribe Newsletter */}
            {/*<div className="max-w-xs w-full">
              <h6 className="font-medium">Stay up to date</h6>
              <form className="mt-6 flex items-center gap-2">
                <Input type="email" placeholder="Enter your email" />
                <Button>Subscribe</Button>
              </form>
            </div>*/}
          </div>
          <Separator />
          <div className="py-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-12 xl:px-0">
            {/* Copyright */}
            <span className="text-muted-foreground">
              <p className="flex text-center">
                Créé avec ❤️ par&nbsp;
                <Link
                  className="flex items-center gap-2 hover:underline hover:underline-offset-4"
                  href="https://hetpatel.web.app/"
                >
                  Het
                  <Image
                    aria-hidden
                    src="/Het.webp"
                    alt="Het's profile picture"
                    width={26}
                    height={26}
                    className="rounded-md"
                  />
                </Link>
              </p>
            </span>

            <div className="flex items-center gap-5 text-muted-foreground">
              <Link href="https://x.com/het_dev" target="_blank">
                <TwitterIcon className="h-5 w-5" />
              </Link>
              <Link href="mailto:hetpatel.contact@gmail.com" target="_blank">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
