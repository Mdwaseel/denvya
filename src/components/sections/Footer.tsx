import { asset } from "@/lib/utils";

const cols = [
  { h: "Explore", items: ["ARC One", "Technology", "Denvya Connect", "Oral Wellness", "Our Science"] },
  { h: "Company", items: ["Our Story", "Contact", "Support"] },
  { h: "Legal", items: ["Privacy Policy", "Terms", "Cookie Preferences", "Accessibility"] },
];

export default function Footer() {
  return (
    <footer data-theme="dark" className="bg-navy-deep text-white">
      <div className="container-x py-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src={asset("brand/logo-lockup-white.png")} alt="Denvya Technologies Private Limited" className="h-20 w-auto" />
            <p className="mt-8 max-w-[44ch] text-[15px] leading-relaxed text-white/60">
              A premium technology brand rethinking everyday oral care through thoughtful design, connected experiences and evidence-led development.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {cols.map((c) => (
              <div key={c.h}>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">{c.h}</h3>
                <ul className="mt-5 space-y-3 text-[14px] text-white/60">
                  {c.items.map((i) => (
                    <li key={i}>
                      <a href="#top" className="transition-colors hover:text-white">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-2xl bg-white/[0.04] p-7">
          <p className="max-w-4xl text-[12.5px] leading-relaxed text-white/45">
            ARC One is currently in development. Product images may represent concepts. Features, specifications, performance and availability are subject to change following engineering verification, testing and applicable regulatory requirements. Denvya Connect and the AI Coach are planned features and are not intended to diagnose dental conditions or replace a dentist's advice.
          </p>
          <div className="mt-8 flex flex-col gap-3 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Denvya Technologies Private Limited. All rights reserved.</span>
            <span className="wordmark text-[11px] text-white/70">Intelligence in Every Ritual</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
