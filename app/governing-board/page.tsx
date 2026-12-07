import SectionHeading from "@/components/SectionHeading";
import Reveal, { StaggerGroup, StaggerItem } from "@/components/Reveal";
import AkhadaImage from "@/components/AkhadaImage";

export const metadata = {
  title: "Governing Board | Ashtedu Akhada",
  description:
    "President, Secretary, and executive members who steer Mardani Khel Ashtedu Akhada Bharat.",
};

const board = [
  {
    name: "MP Sree Ramdasji Tadas",
    role: "President",
    img: "/People/01-ramdasji-tadas.jpg",
  },
  {
    name: "Rajesh Talmale",
    role: "Secretary",
    img: "/People/02-rajesh-talmale.jpg",
  },
  {
    name: "Dr. Sambhaji Bhosale",
    role: "Vice President",
    img: "/People/03-sambhaji-bhosale.jpg",
  },
  {
    name: "Sachin Humane",
    role: "Social Media Head",
    img: "/People/04-sachin-humane.jpg",
  },
  {
    name: "Dr. Sharadh Surywanshi",
    role: "Joint Secretary",
    img: "/People/05-sharadh-surywanshi.jpg",
  },
  {
    name: "Dr. Vivekji Awsare",
    role: "Guidance of Federation",
    img: "/People/06-vivekji-awsare.jpg",
  },
  {
    name: "Mr. Rushi Supare",
    role: "Joint Secretary",
    img: "/People/07-rushi-supare.jpg",
  },
  {
    name: "Rajkumar",
    role: "Treasurer",
    img: "/People/08-rajkumar.jpg",
  },
  {
    name: "Guru Vijay Sharma",
    role: "Technical Team Head",
    img: "/People/09-vijay-sharma.jpg",
  },
  {
    name: "S. Bhuvaneswari",
    role: "Member",
    img: "/People/10-bhuvaneswari.jpg",
  },
  {
    name: "Guru Romen Singh",
    role: "Member",
    img: "/People/11-romen-singh.jpg",
  },
  {
    name: "Guru Dharmendra Gujer",
    role: "Member",
    img: "/People/12-dharmendra-gujer.jpg",
  },
  {
    name: "Satendra Rana",
    role: "Member",
    img: "/People/13-satendra-rana.jpg",
  },
  {
    name: "Guru Debeheet Gogai",
    role: "Member",
    img: "/People/15-debeheet-gogai.jpg",
  },
  {
    name: "Guru Suresh Lavate",
    role: "Member",
    img: "/People/16-suresh-lavate.jpg",
  },
  {
    name: "Guru Jagdish Deshmukh",
    role: "Member",
    img: "/People/17-jagdish-deshmukh.jpg",
  },
];

export default function GoverningBoardPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-saffron-700/30 bg-charcoal-900">
        <div className="absolute inset-0 texture-grain" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-heading text-xs uppercase tracking-[0.4em] text-saffron-500">
              Leadership
            </p>
            <h1 className="mt-3 font-display text-4xl font-black uppercase tracking-wide text-parchment-100 sm:text-5xl">
              Governing Board
            </h1>
            <p className="mt-4 max-w-2xl text-parchment-500">
              Officers and members of Mardani Khel — Ashtedu Akhada, in official
              order.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal-950 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={`${board.length} Officers`}
            title="Meet the Board"
          />

          <StaggerGroup
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            stagger={0.06}
          >
            {board.map((m) => (
              <StaggerItem key={`${m.role}-${m.name}`}>
                <article className="group overflow-hidden border border-charcoal-700 bg-charcoal-900 transition-colors hover:border-saffron-600/50">
                  <div className="relative aspect-[3/4] overflow-hidden bg-charcoal-800">
                    <AkhadaImage
                      src={m.img}
                      alt={m.name}
                      label={m.role}
                      className="h-full w-full"
                      imgClassName="object-cover object-top transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/80 to-transparent p-4 pt-16">
                      <p className="font-heading text-xs uppercase tracking-[0.25em] text-saffron-500">
                        {m.role}
                      </p>
                      <h3 className="mt-1 font-heading text-lg font-bold uppercase tracking-wide text-parchment-100">
                        {m.name}
                      </h3>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
