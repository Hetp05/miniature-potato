import Image from "next/image";

export const Logo = () => (
  <Image
    src="/lyre-rounded-small.webp"
    alt="Logo"
    width={38}
    height={38}
    loading="lazy"
    // layout="responsive"
    quality={25}
    className="border border-accent-border shadow-accent rounded-md"
  />
);
