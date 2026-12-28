type HeroPhotoProps = {
  /** The Homepage shows the photograph on phones too, from a 1280 px copy (36 KB). */
  phones?: boolean;
};

/**
 * Asks for the hero photograph up front. It is a CSS background, which the browser only finds
 * after the stylesheet. React places these in <head>; the breakpoint matches globals.css.
 */
export default function HeroPhoto({ phones = false }: HeroPhotoProps) {
  return (
    <>
      {phones ? <link rel="preload" as="image" href="/images/courthouse-hero-1280.webp" media="(max-width: 900px)" fetchPriority="high" /> : null}
      <link rel="preload" as="image" href="/images/courthouse-hero.webp" media="(min-width: 901px)" fetchPriority="high" />
    </>
  );
}
