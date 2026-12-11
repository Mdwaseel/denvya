import { ArrowRight } from "lucide-react";

const steps = [
  {
    title: "Meet ORYN-1. A U-shaped brushing architecture.",
    body: "A handheld body, a compact display and a U-shaped mouthpiece designed to surround multiple tooth surfaces at once. Everything about the device is being refined around comfort, fit and everyday practicality.",
    bullets: ["Multi-surface U-shaped module", "Compact colour display", "Wi-Fi to Denvya Connect"],
  },
  {
    title: "Bristles, up close.",
    body: "Fine bristle blades line the walls and floor of the mouthpiece, with warm LED guidance running through the channel. Fit, flexibility and adult dental-arch compatibility are being evaluated so the mouthpiece feels natural from the first use.",
    bullets: ["Bristles on three faces of every tooth", "Flexible translucent mouthpiece", "LED guidance along the arch", "Adult fit study in progress"],
  },
  {
    title: "An ergonomic handheld body.",
    body: "Handle proportions, weight distribution, grip and materials are being refined so the device sits comfortably in the hand and on the shelf.",
    bullets: ["Balanced weight", "Textured side grips", "Refined champagne finish", "Portable charging concept"],
  },
];

export default function Features() {
  return (
    <section id="oryn-1" data-features className="relative lg:h-screen">
      <div className="container-x relative grid grid-cols-1 lg:h-full lg:grid-cols-12 lg:items-center">
        <div className="relative lg:col-span-5 lg:col-start-8 lg:h-[62vh]">
          {steps.map((s) => (
            <div
              key={s.title}
              data-step
              className="flex min-h-[92vh] flex-col justify-end pb-16 pt-[46vh] lg:absolute lg:inset-0 lg:min-h-0 lg:justify-center lg:py-0 lg:pt-0"
            >
              <div className="rounded-2xl bg-ivory/85 p-6 backdrop-blur-md lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
                <h2 className="display-md max-w-[16ch] text-balance font-semibold">{s.title}</h2>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-slate sm:text-base">{s.body}</p>
                <ul data-bullets className="mt-7 flex flex-col gap-3">
                  {s.bullets.map((b) => (
                    <li key={b} data-bullet className="flex items-center gap-3 text-[15px] font-medium text-navy">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-navy text-white">
                        <ArrowRight size={14} strokeWidth={2.2} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 hidden lg:block">
        <div className="container-x flex items-center gap-3">
          {steps.map((s) => (
            <div key={s.title} className="h-[3px] w-20 overflow-hidden rounded-full bg-navy/10">
              <div data-bar className="h-full w-full origin-left scale-x-0 bg-navy" />
            </div>
          ))}
          <span className="ml-2 text-[12px] text-mist">Scroll to explore the device</span>
        </div>
      </div>
    </section>
  );
}
