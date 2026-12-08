import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Words brighten one by one as the paragraph scrolls through the viewport. */
export function TextReveal({ text, className, dark }: { text: string; className?: string; dark?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const spans = ref.current!.querySelectorAll("span[data-word]");
      gsap.fromTo(
        spans,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={cn("font-display font-medium", dark ? "text-white" : "text-navy", className)}>
      {words.map((w, i) => (
        <span key={i} data-word className="inline-block whitespace-pre">
          {w}{i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
