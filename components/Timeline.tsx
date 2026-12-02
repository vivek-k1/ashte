"use client";

import SectionHeading from "./SectionHeading";
import Reveal, { StaggerGroup, StaggerItem } from "./Reveal";
import AkhadaImage from "./AkhadaImage";

const milestones = [
  {
    year: "Ancient Era",
    title: "Origins in Bharat",
    text: "Mardani Khel–Ashtedu Akhada is our traditional adventurous, cultural, and yogic martial art — a modified name for Ashtedu Akhada. Its roots reach back to ancient times, and it was taken up in the 1600s by Chhatrapati Shivaji Raje Bhosale. The ancient name of the art used to forge Hindavi Swarajya was Dandpatta. In the modern era that name became Mardani Khel–Ashtedu Akhada. It joins adventure, culture, sports science, and physical education: a traditional and scientific game redeveloped by generations of teachers for modern practice. Yogic movement builds flexibility, dynamic movement trains sudden defence, and training body, mind, and soul together strengthens life. Today it is practised as a global sport, with the aim of wider international recognition and, in time, the Olympic Games.",
  },
  {
    year: "The Name",
    title: "What Ashtedu Means",
    text: "In the traditional language of Maharashtra, Ashtedu describes a slow gathering of mind and soul that becomes a fast, sudden attack — a joint passage of legs and arms. First the mind and body move together, the right way to use fists and feet. Then it is a way to control or calm a fight: the right way to stop the struggle of every part of the body and help build a more peaceful world. Mardani, in the masculine sense, means adventure. For thousands of years the game was known as Dandpatta. It is now known as Mardani Khel–Ashtedu Akhada.",
  },
  {
    year: "The Arsenal",
    title: "Weapons and Ancient Law",
    text: "Stick, shield, sword, dandpatta, and vortex are taught, together with shiv-vitta, bhovra, bhana, and torni. The rules of the game have been set down in Sanskrit, a language in use for five thousand years.",
  },
  {
    year: "Bharat",
    title: "Among India’s Martial Arts",
    text: "In Bharat, Mardani Khel–Ashtedu Akhada grew alongside arts known as Gowda Akhada, Ishaan Akhada, Lathi-Yudha, Kalaripayattu, and Paika Akhada. There is no single official record of the first training of body, mind, and soul, yet the origin of martial arts begins in Bharat, and the technique has kept turning with each age.",
  },
  {
    year: "2014",
    title: "National Recognition",
    text: "Since 2014 the sport has been recognized by the School Games Federation of India. This organization is a recognized body of the Ministry of Youth and Sports, Government of India.",
  },
  {
    year: "The Path",
    title: "Unity, Speed, and a Way of Life",
    text: "The art shares some features with martial arts practised in the USA, Russia, Rome, Italy, Japan, China, Oman, and neighbouring countries, because many styles met as it developed. It remains its own path. Through this game we preserve our culture and carry a message of unity and peace from the age of Shivaji’s rule. Physically it is very fast: sudden, active movement, with a mirage in the legs. Its principles are sympathetic movement of the whole body, mind and life together, seen from a different point of view than many oriental arts. Ashtedu is the unity of body, mind, soul, and life. In training we calm the mind, control the power of the soul, and match the mind to the movement, then carry that harmony into life and society. This is not street fighting. To practise it is a way of life. The sport is played across the world. In modern Bharat it holds great importance as our martial heritage and as a Maharashtrian game the world is working to know more widely.",
  },
];

export default function Timeline() {
  return (
    <section className="relative overflow-hidden bg-charcoal-950 py-20 sm:py-28">
      <div className="absolute right-0 top-0 hidden h-full w-1/3 opacity-20 lg:block">
        <AkhadaImage
          src="/pics/shivaji-2.webp"
          alt="Shivaji Maharaj statue"
          label="Legacy"
          className="h-full w-full"
          imgClassName="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-charcoal-950" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Discover Our History"
          title="Mardani Khel — Ashtedu Akhada"
        />

        <div className="relative mt-14 max-w-3xl">
          <div className="absolute bottom-0 left-[11px] top-2 w-0.5 bg-gradient-to-b from-saffron-600 via-crimson-600 to-charcoal-700 sm:left-[15px]" />

          <StaggerGroup className="space-y-10" stagger={0.12}>
            {milestones.map((m) => (
              <StaggerItem key={m.title} className="relative flex gap-6 sm:gap-8">
                <div className="relative z-10 mt-1.5 h-6 w-6 shrink-0 sm:h-8 sm:w-8">
                  <span className="absolute inset-0 clip-blade-sm bg-saffron-600" />
                  <span className="absolute inset-1.5 clip-blade-sm bg-charcoal-950 sm:inset-2" />
                </div>
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-saffron-500">
                    {m.year}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold uppercase tracking-wide text-parchment-100 sm:text-2xl">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-parchment-500 sm:text-base">
                    {m.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <Reveal className="mt-16 lg:hidden">
          <AkhadaImage
            src="/pics/shivaji-2.webp"
            alt="Shivaji Maharaj"
            label="Legacy"
            className="aspect-[16/9] w-full border border-charcoal-700"
          />
        </Reveal>
      </div>
    </section>
  );
}
