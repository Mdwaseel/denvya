import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useDevice } from "@/lib/device-context";
import { asset } from "@/lib/utils";
import { trackLead } from "@/lib/pixel";

export default function Waitlist() {
  const { setName } = useDevice();
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    // Wire this to the waitlist CRM endpoint before launch (server-side validation and consent capture required).
    await new Promise((r) => setTimeout(r, 900));
    trackLead();
    setBusy(false);
    setDone(true);
  };

  return (
    <section id="waitlist" data-pose="offLeft" data-theme="dark" className="relative bg-navy py-20 text-white sm:py-24 lg:py-28">
      <div data-reveal className="container-x mb-16 flex flex-col items-start gap-6 lg:mb-24">
        <img src={asset("brand/logo-lockup-white.png")} alt="Denvya" className="h-16 w-auto sm:h-20" />
        <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Intelligence in Every Ritual.</p>
      </div>
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 data-reveal className="display-lg max-w-[14ch] text-balance font-semibold text-white">
            Designed for tomorrow. Thoughtfully developed today.
          </h2>
          <p data-reveal className="mt-6 max-w-[50ch] text-base leading-relaxed text-white/70 sm:text-lg">
            Denvya ORYN-1 is currently in development. Join us as we work towards a more considered approach to everyday oral care, and receive meaningful product and launch updates as ORYN-1 progresses.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div data-reveal className="max-w-xl rounded-2xl border border-white/12 bg-black/25 p-7 backdrop-blur-md sm:p-9">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-6">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-champagne text-navy">
                    <Check size={22} strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white">You're on the list.</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                    Thank you for your interest in Denvya. We'll share meaningful product and launch updates as ORYN-1 progresses through development.
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                  <div>
                    <label htmlFor="first-name" className="text-[13px] font-medium text-white/70">
                      First name
                    </label>
                    <input
                      id="first-name"
                      name="firstName"
                      required
                      autoComplete="given-name"
                      onChange={(e) => setName(e.target.value.trim() || "Isaac")}
                      className="mt-2 h-12 w-full rounded-md border border-white/15 bg-transparent px-4 text-white placeholder:text-white/35 focus:border-champagne"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-[13px] font-medium text-white/70">
                      Email address
                    </label>
                    <input id="email" name="email" type="email" required autoComplete="email" className="mt-2 h-12 w-full rounded-md border border-white/15 bg-transparent px-4 text-white placeholder:text-white/35 focus:border-champagne" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label htmlFor="country" className="text-[13px] font-medium text-white/70">
                      Country <span className="text-white/40">(optional)</span>
                    </label>
                    <input id="country" name="country" autoComplete="country-name" className="mt-2 h-12 w-full rounded-md border border-white/15 bg-transparent px-4 text-white placeholder:text-white/35 focus:border-champagne" placeholder="India" />
                  </div>
                  <label className="flex items-start gap-3 text-[13px] leading-relaxed text-white/70">
                    <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#12ccff]" />
                    <span>I agree to receive product development updates from Denvya and I have read the Privacy Policy. You can unsubscribe at any time.</span>
                  </label>
                  <Button type="submit" variant="light" className="w-full" disabled={busy}>
                    {busy ? "Joining" : "Join the Waitlist"}
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
