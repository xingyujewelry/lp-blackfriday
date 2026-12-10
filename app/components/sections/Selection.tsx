"use client";

import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../ui";

const carouselImages: { src: string; alt: string }[] = [
  { src: "/img1.webp", alt: "Brinco dourado com pérola" },
  { src: "/img2.webp", alt: "Colar dourado com pingente cravejado" },
  { src: "/img3.webp", alt: "Brinco coração com pedra verde cravejado" },
  { src: "/img5.webp", alt: "Brinco argola dourada cravejada" },
  { src: "/img6.webp", alt: "Anel dourado solitário cravejado" },
  { src: "/img7.webp", alt: "Pulseira prateada de trevos cravejados" },
  { src: "/img8.webp", alt: "Anel ajustável com pedra amarela" },
];

function SelectionCard({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="group relative overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-white ring-1 ring-gold/30">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
    </figure>
  );
}

export function Selection() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start", containScroll: false },
    [
      AutoScroll({
        playOnInit: true,
        speed: 0.45,
        direction: "forward",
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const slides = [...carouselImages, ...carouselImages];

  return (
    <section className="relative overflow-hidden bg-background py-28 sm:py-32">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-seigaiha opacity-40" />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            tag="Coleção Triunfo"
            title="Conheça algumas das semijoias da Coleção Triunfo"
          />
        </Reveal>
      </div>

      <Reveal delay={100}>
        <div className="relative mt-16 sm:mt-20">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background via-background/80 to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background via-background/80 to-transparent sm:w-28" />

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-5 flex sm:-ml-6">
              {slides.map((image, i) => (
                <div
                  key={`${image.src}-${i}`}
                  className="min-w-0 flex-[0_0_72%] pl-5 sm:flex-[0_0_38%] sm:pl-6 lg:flex-[0_0_26%] xl:flex-[0_0_22%]"
                >
                  <SelectionCard
                    src={image.src}
                    alt={i < carouselImages.length ? image.alt : ""}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
