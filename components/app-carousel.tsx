"use client";

import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon, BuildingsIcon, CubeIcon, VirtualRealityIcon } from "@phosphor-icons/react/ssr";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { Locale, siteCopy } from "@/lib/site-copy";
import { cn } from "@/lib/utils";
import projectImage from "@/public/ivenxr-carrossel-obras.webp";
import structureImage from "@/public/ivenxr-demo-estruturas.webp";
import presentationImage from "@/public/ivenxr-carrossel-apresentacao.webp";

const projectSlides = [
  { image: projectImage, Icon: BuildingsIcon },
  { image: structureImage, Icon: CubeIcon },
  { image: presentationImage, Icon: VirtualRealityIcon },
];

const options = {
  align: "start",
  loop: true,
  duration: 22,
  breakpoints: {
    "(prefers-reduced-motion: reduce)": { duration: 0 },
  },
} as const;

const maquettePoster = "/ivenxr-maquete-estatica.svg";

export function AppCarousel({ copy }: { copy: (typeof siteCopy)[Locale]["features"] }) {
  const [api, setApi] = useState<CarouselApi>();
  const maquetteMedia = useRef<HTMLDivElement>(null);
  const [maquetteInView, setMaquetteInView] = useState(false);
  const slides = [
    { ...copy.maquette, Icon: CubeIcon, kind: "maquette" as const },
    ...copy.items.map((item, index) => ({ ...item, ...projectSlides[index], kind: "project" as const })),
  ];
  const subscribe = useCallback((notify: () => void) => {
    if (!api) return () => {};

    api.on("select", notify).on("reInit", notify);
    return () => {
      api.off("select", notify).off("reInit", notify);
    };
  }, [api]);
  const activeIndex = useSyncExternalStore(subscribe, () => api?.selectedScrollSnap() ?? 0, () => 0);

  useEffect(() => {
    const media = maquetteMedia.current;
    if (!media) return;

    const observer = new IntersectionObserver(([entry]) => setMaquetteInView(entry.isIntersecting));
    observer.observe(media);
    return () => observer.disconnect();
  }, []);

  return (
    <Carousel opts={options} setApi={setApi} aria-label={copy.carousel.label} aria-roledescription={copy.carousel.role}>
      <div className="relative">
        <CarouselContent className="cursor-grab [touch-action:pan-y_pinch-zoom] active:cursor-grabbing">
          {slides.map((slide, index) => {
            const { title, description, imageAlt, Icon } = slide;
            const isActive = index === activeIndex;

            return (
              <CarouselItem key={title} aria-label={title} aria-roledescription={copy.carousel.itemRole} aria-hidden={!isActive}>
                <Card className="grid h-full gap-0 py-0 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
                  <div ref={slide.kind === "maquette" ? maquetteMedia : undefined} className="relative min-w-0 overflow-hidden bg-muted md:min-h-88">
                    {slide.kind === "maquette" ? (
                      <picture>
                        <source media="(prefers-reduced-motion: reduce)" srcSet={maquettePoster} />
                        <Image
                          src={isActive && maquetteInView ? "/ivenxr-maquete.svg" : maquettePoster}
                          width={1000}
                          height={600}
                          alt={imageAlt}
                          unoptimized
                          draggable={false}
                          className="aspect-[5/3] w-full object-contain md:absolute md:inset-0 md:h-full md:aspect-auto"
                        />
                      </picture>
                    ) : (
                      <Image
                        src={slide.image}
                        alt={imageAlt}
                        unoptimized
                        draggable={false}
                        className="aspect-[3/2] w-full object-cover md:absolute md:inset-0 md:h-full md:aspect-auto"
                      />
                    )}
                  </div>
                  <CardHeader className="content-center gap-4 p-5 sm:p-8 md:pr-18 lg:py-10 lg:pl-10">
                    <span className="grid size-9 place-items-center rounded-md bg-muted">
                      <Icon aria-hidden="true" className="size-5" weight="duotone" />
                    </span>
                    <div className="grid gap-2">
                      <CardTitle as="h3">{title}</CardTitle>
                      <CardDescription className="max-w-[34ch]">{description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 aspect-[3/2] md:inset-y-0 md:aspect-auto">
          <CarouselPrevious
            type="button"
            size="icon-lg"
            aria-label={copy.carousel.previous}
            className="pointer-events-auto left-3 bg-background sm:left-4"
          >
            <ArrowLeftIcon aria-hidden="true" weight="bold" className="size-5 motion-safe:transition-transform motion-safe:group-hover/button:-translate-x-0.5" />
          </CarouselPrevious>
          <CarouselNext
            type="button"
            size="icon-lg"
            variant="default"
            aria-label={copy.carousel.next}
            className="pointer-events-auto right-3 sm:right-4"
          >
            <ArrowRightIcon aria-hidden="true" weight="bold" className="size-5 motion-safe:transition-transform motion-safe:group-hover/button:translate-x-0.5" />
          </CarouselNext>
        </div>
      </div>

      <div role="group" aria-label={copy.carousel.navigation} className="mt-3 flex items-center justify-center">
        {slides.map(({ title }, index) => (
          <Button
            key={title}
            type="button"
            variant="ghost"
            aria-label={title}
            aria-current={index === activeIndex ? true : undefined}
            onClick={() => api?.scrollTo(index)}
            disabled={!api}
            size="icon"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 motion-safe:transition-[width,background-color]",
                index === activeIndex ? "w-5 bg-primary" : "w-2.5 bg-primary/35",
              )}
            />
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">{slides[activeIndex].title}</p>
    </Carousel>
  );
}
