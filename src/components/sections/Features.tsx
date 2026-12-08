const steps = [
  {
    title: "A U-shaped brushing architecture.",
    body: "Bristles positioned to surround multiple tooth surfaces at once. Fit, flexibility and adult dental-arch compatibility are being evaluated so the mouthpiece feels natural from the first use.",
    chips: ["Multi-surface bristles", "Flexible mouthpiece", "Adult fit study", "LED guidance"],
  },
  {
    title: "A considered display.",
    body: "A compact colour display communicates the essentials: your routine, your progress and nothing else. Pick up the device, choose a routine and follow the guidance.",
    chips: ["Routine progress", "Session guidance", "Minimal controls", "Personal greeting"],
  },
  {
    title: "An ergonomic handheld body.",
    body: "Handle proportions, weight distribution, grip and materials are being refined so the device sits comfortably in the hand and on the shelf.",
    chips: ["Balanced weight", "Refined materials", "Portable charging concept", "Bluetooth to Denvya Connect"],
  },
];

export default function Features() {
  return (
    <section id="arc-one" data-features className="relative lg:h-screen">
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
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.chips.map((c) => (
                    <li key={c} className="rounded-full border border-navy/12 bg-white px-3.5 py-1.5 text-[13px] font-medium text-navy">
                      {c}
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
