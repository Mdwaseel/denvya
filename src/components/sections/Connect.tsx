import { motion } from "framer-motion";
import { Bell, Brain, CalendarCheck, Lock, Wifi } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { useDevice } from "@/lib/device-context";
import { greetingForNow } from "@/lib/utils";

const week = [
  { d: "M", am: 1, pm: 1 },
  { d: "T", am: 1, pm: 1 },
  { d: "W", am: 1, pm: 0 },
  { d: "T", am: 1, pm: 1 },
  { d: "F", am: 1, pm: 1 },
  { d: "S", am: 0, pm: 1 },
  { d: "S", am: 1, pm: 1 },
];

function Phone() {
  const { name, mode } = useDevice();
  return (
    <div className="relative mx-auto w-[300px] rounded-[44px] border border-navy/15 bg-navy p-3 shadow-[0_40px_80px_-30px_rgba(23,23,23,0.45)]">
      <div className="rounded-[34px] bg-ivory p-5 text-navy">
        <div className="flex items-center justify-between text-[11px] text-slate">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <Wifi size={11} /> ORYN-1
          </span>
        </div>
        <p className="mt-5 text-[13px] text-slate">{greetingForNow()}</p>
        <p className="font-display text-2xl font-semibold tracking-tight">{name || "there"}</p>

        <div className="mt-5 rounded-2xl bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-slate">This week</span>
            <span className="text-[12px] font-medium" style={{ color: "#171717" }}>
              12 of 14 sessions
            </span>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-2">
            {week.map((w, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div className="flex h-16 w-full flex-col justify-end gap-1">
                  <motion.span
                    className="block w-full rounded-sm"
                    style={{ background: w.am ? mode.ring : "#eae5da" }}
                    initial={{ height: 0 }}
                    whileInView={{ height: 28 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.span
                    className="block w-full rounded-sm"
                    style={{ background: w.pm ? "#171717" : "#eae5da" }}
                    initial={{ height: 0 }}
                    whileInView={{ height: 28 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <span className="text-[10px] text-mist">{w.d}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-4 text-[10px] text-mist">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm" style={{ background: mode.ring }} /> Morning
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-navy" /> Evening
            </span>
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-navy p-4 text-white">
          <div className="flex items-center gap-2 text-[12px] font-medium">
            <Brain size={14} className="text-champagne" /> AI Coach
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-white/80">
            Your morning sessions were consistent this week. Wednesday evening was missed. A reminder at 9:30 pm could help.
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-[12px]">
          <span className="flex items-center gap-2 text-slate">
            <Bell size={13} /> Evening reminder
          </span>
          <span className="relative h-5 w-9 rounded-full bg-navy">
            <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white" />
          </span>
        </div>
        <p className="mt-4 text-center text-[10px] text-mist">Preview. Features are planned and in development.</p>
      </div>
    </div>
  );
}

const journal = ["Brushing-session history", "Session duration", "Daily usage frequency", "Morning and evening consistency", "Weekly and monthly trends", "Routine reminders"];
const coach = ["Personalised habit summaries", "Brushing consistency insights", "General oral-care education", "Routine recommendations", "Helpful reminders", "Dental appointment preparation"];

export default function Connect() {
  return (
    <section id="connect" data-pose="connect" className="container-x py-24 sm:py-32 lg:py-40">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        {/* On desktop the left half is reserved for the ORYN-1 screen close-up (3D stage), with the phone mock sitting beside it. */}
        <div className="order-2 lg:order-1 lg:col-span-7 lg:self-stretch">
          <div className="lg:sticky lg:top-[calc(50vh-290px)] lg:ml-auto lg:mr-4 lg:w-[300px]">
            <Phone />
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-5">
          <h2 data-reveal className="display-md max-w-[14ch] text-balance font-semibold">
            Your routine. Your insights. Your progress.
          </h2>
          <p data-reveal className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate">
            Your oral-care habits are part of your everyday life. Denvya Connect is being developed to bring your brushing activity into one organised and accessible digital experience, with a planned AI Coach that makes oral-care information easier to understand.
          </p>

          <Stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <StaggerItem className="rounded-2xl bg-white p-6">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
                <CalendarCheck size={18} strokeWidth={1.6} /> Oral Wellness Journal
              </h3>
              <ul className="mt-5 space-y-3 text-[15px] text-slate">
                {journal.map((j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                    {j}
                  </li>
                ))}
              </ul>
            </StaggerItem>
            <StaggerItem className="rounded-2xl bg-white p-6">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
                <Brain size={18} strokeWidth={1.6} /> Denvya AI Coach
              </h3>
              <ul className="mt-5 space-y-3 text-[15px] text-slate">
                {coach.map((j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                    {j}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          </Stagger>

          <div data-reveal className="mt-4 flex items-start gap-4 rounded-2xl border border-navy/10 bg-white p-6">
            <Lock size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-navy" />
            <div>
              <h3 className="font-display text-lg font-semibold tracking-tight">Your information, under your control.</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-slate">
                We are designing Denvya Connect with privacy as a fundamental consideration. Our planned approach includes secure account access, encrypted data transmission, transparent data permissions and user-controlled records. Denvya Connect is not a dental diagnostic platform and does not replace professional dental advice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
