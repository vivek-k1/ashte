"use client";

import SectionHeading from "./SectionHeading";
import { StaggerGroup, StaggerItem } from "./Reveal";
import AkhadaImage from "./AkhadaImage";
import { featuredPhotos } from "@/lib/featured";

export default function FeaturedPhotos() {
  return (
    <section className="bg-charcoal-900 py-20 texture-grain sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker="Highlights" title="Featured Photos" />
        <p className="mt-4 max-w-2xl text-parchment-500">
          Leadership moments, championships, and official programmes from across
          the federation.
        </p>

        <StaggerGroup
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          stagger={0.06}
        >
          {featuredPhotos.map((photo) => (
            <StaggerItem key={photo.img}>
              <article className="group overflow-hidden border border-charcoal-700 bg-charcoal-950 transition-colors hover:border-saffron-600/40">
                <AkhadaImage
                  src={photo.img}
                  alt={photo.title}
                  className="aspect-[4/3] w-full transition-transform duration-300 group-hover:scale-105"
                  imgClassName="object-cover object-center"
                />
                <div className="border-t border-saffron-700/20 p-4">
                  <p className="font-heading text-[10px] uppercase tracking-[0.3em] text-saffron-500">
                    {photo.caption}
                  </p>
                  <h3 className="mt-2 font-heading text-sm font-bold uppercase leading-snug tracking-wide text-parchment-100 sm:text-base">
                    {photo.title}
                  </h3>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
