import { Accordion } from "@/components/ui/Accordion";

const items = [
  { q: "What is Denvya ORYN-1?", a: "ORYN-1 is a smart oral-care device currently in development, featuring a proposed U-shaped brushing system and a connected digital experience." },
  { q: "Is ORYN-1 available for purchase?", a: "Not yet. ORYN-1 is currently in its research and development phase. Join our waitlist to receive product and launch updates." },
  { q: "Is it designed for adults?", a: "The initial product is being developed for adult users. Final suitability will depend on mouthpiece sizing and validation." },
  { q: "Will it have a mobile application?", a: "Denvya Connect is planned as the companion application for compatible iOS and Android devices." },
  { q: "Will it include AI?", a: "An AI Coach is planned to provide educational information and support users in understanding their brushing habits." },
  { q: "Can it diagnose dental problems?", a: "No. Denvya is not being developed as a diagnostic or dental treatment device." },
  { q: "How often will I need to replace the brush module?", a: "The recommended replacement interval will be established following bristle-wear, hygiene and performance testing." },
];

export default function Faq() {
  return (
    <section id="support" data-pose="offRight" className="container-x py-24 sm:py-32 lg:py-40">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 data-reveal className="display-md max-w-[14ch] text-balance font-semibold">
            Questions people ask before launch.
          </h2>
          <p data-reveal className="mt-6 max-w-[40ch] text-base leading-relaxed text-slate">
            Clear information about capabilities and limitations is part of how we want every interaction with Denvya to feel.
          </p>
        </div>
        <div className="lg:col-span-7">
          <div data-reveal>
            <Accordion items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
