import { lazy, Suspense, useRef } from "react";
import { DeviceProvider } from "@/lib/device-context";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useChoreography } from "@/hooks/useChoreography";
import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Band from "@/components/sections/Band";
import Features from "@/components/sections/Features";
import Modes from "@/components/sections/Modes";
import Product from "@/components/sections/Product";
import Technology from "@/components/sections/Technology";
import Connect from "@/components/sections/Connect";
import About from "@/components/sections/About";
import Science from "@/components/sections/Science";
import Faq from "@/components/sections/Faq";
import Waitlist from "@/components/sections/Waitlist";
import Footer from "@/components/sections/Footer";

const Stage = lazy(() => import("@/components/three/Stage"));

function Choreography() {
  useChoreography();
  return null;
}

export default function App() {
  useSmoothScroll();
  const root = useRef<HTMLDivElement>(null);
  return (
    <DeviceProvider>
      <div id="top" ref={root} className="relative min-h-screen">
        <Suspense fallback={null}>
          <Stage eventSource={root} />
        </Suspense>
        <Choreography />
        <Nav />
        <main className="relative z-10">
          <Hero />
          <Features />
          <Band />
          <Technology />
          <Connect />
          <Modes />
          <Product />
          <About />
          <Science />
          <Faq />
          <Waitlist />
        </main>
        <Footer />
      </div>
    </DeviceProvider>
  );
}
