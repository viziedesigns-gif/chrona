"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ImmersivePhotoCard } from "@/components/timeline/ImmersivePhotoCard";
import { monthName } from "@/lib/utils";

type Photo = Parameters<typeof ImmersivePhotoCard>[0]["photo"];
type Groups = {
  year: number;
  months: { month: number; photos: Photo[] }[];
}[];

export function ImmersiveTimeline({ groups }: { groups: Groups }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const memories = useMemo(
    () =>
      groups.flatMap((group) =>
        group.months.flatMap((month) =>
          month.photos.map((photo) => ({
            photo,
            year: group.year,
            month: month.month,
          })),
        ),
      ),
    [groups],
  );

  const [travel, setTravel] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(900);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollY, scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const scrollVelocity = useVelocity(scrollY);
  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -travel],
  );
  const movingScale = useTransform(scrollVelocity, (velocity) => {
    if (prefersReducedMotion) return 1;
    return Math.max(0.72, 1 - Math.min(Math.abs(velocity) / 5200, 0.28));
  });
  const cardScale = useSpring(movingScale, {
    stiffness: 190,
    damping: 26,
    mass: 0.55,
  });

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setViewportHeight(window.innerHeight);
      setTravel(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [memories.length]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = Math.min(
      memories.length - 1,
      Math.max(0, Math.round(progress * (memories.length - 1))),
    );
    setActiveIndex(nextIndex);
  });

  const activeMemory = memories[activeIndex] ?? memories[0];
  const sectionHeight = `${Math.max(
    viewportHeight,
    travel + viewportHeight * 1.15,
  )}px`;

  return (
    <main className="min-h-screen overflow-clip bg-[#050505] text-white">
      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between p-4 sm:p-6">
        <div>
          <div className="font-semibold tracking-tight">Chroma</div>
          <div className="text-[10px] uppercase tracking-[0.32em] text-white/40">
            Immersive timeline
          </div>
        </div>
        <ButtonLink href="/timeline" variant="secondary">
          Exit
        </ButtonLink>
      </header>

      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(126,96,255,0.18),transparent_36%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl"
        >
          <p className="text-xs uppercase tracking-[0.48em] text-white/45">
            Your story in motion
          </p>
          <h1 className="mt-5 text-5xl font-medium tracking-[-0.055em] sm:text-7xl lg:text-8xl">
            Turn the dial of time.
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-6 text-white/45 sm:text-base">
            Scroll or swipe to move through your memories. Slow down to bring
            each moment into focus.
          </p>
          <div className="mt-12 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/35">
            <span className="h-px w-10 bg-white/25" />
            Scroll to begin
            <span className="h-px w-10 bg-white/25" />
          </div>
        </motion.div>
      </section>

      <section
        ref={sectionRef}
        style={{ height: sectionHeight }}
        className="relative"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(5,5,5,0.38)_68%,rgba(5,5,5,0.92)_100%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-32 bg-gradient-to-b from-[#050505] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-36 bg-gradient-to-t from-[#050505] to-transparent" />

          <div className="absolute left-1/2 top-[19%] z-40 -translate-x-1/2 text-center">
            <p className="text-[10px] uppercase tracking-[0.42em] text-white/35">
              {activeMemory ? monthName(activeMemory.month) : ""}
            </p>
            <motion.p
              key={activeMemory?.year}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 text-4xl font-light tabular-nums tracking-[-0.04em] sm:text-5xl"
            >
              {activeMemory?.year}
            </motion.p>
          </div>

          <div className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-[58vh] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-white/75 to-transparent">
            <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-black shadow-[0_0_28px_rgba(255,255,255,0.75)]" />
          </div>

          <div className="absolute left-0 top-1/2 h-px w-full bg-white/15">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-300/45 to-transparent" />
          </div>

          <motion.div
            ref={trackRef}
            style={{ x: trackX }}
            className="absolute left-0 top-1/2 flex -translate-y-1/2 items-center gap-[8vw] pl-[calc(50vw-36vw)] pr-[calc(50vw-36vw)] will-change-transform sm:pl-[calc(50vw-26vw)] sm:pr-[calc(50vw-26vw)] lg:pl-[calc(50vw-19vw)] lg:pr-[calc(50vw-19vw)]"
          >
            {memories.map((memory, index) => (
              <div
                key={memory.photo.id}
                className="relative shrink-0"
              >
                <div
                  className={`absolute left-1/2 h-10 w-px -translate-x-1/2 bg-white/25 ${
                    index % 2 === 0 ? "-top-12" : "-bottom-12"
                  }`}
                />
                <div
                  className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.26em] text-white/35 ${
                    index % 2 === 0 ? "-top-[4.4rem]" : "-bottom-[4.4rem]"
                  }`}
                >
                  {monthName(memory.month).slice(0, 3)} · {memory.year}
                </div>
                <ImmersivePhotoCard
                  photo={memory.photo}
                  index={index}
                  total={memories.length}
                  timelineProgress={scrollYProgress}
                  speedScale={cardScale}
                />
              </div>
            ))}
          </motion.div>

          <div className="absolute bottom-7 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4">
            <span className="text-[9px] uppercase tracking-[0.28em] text-white/35">
              Beginning
            </span>
            <div className="h-[2px] w-28 overflow-hidden rounded-full bg-white/10 sm:w-44">
              <motion.div
                style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
                className="h-full w-full bg-white/70"
              />
            </div>
            <span className="text-[9px] uppercase tracking-[0.28em] text-white/35">
              Now
            </span>
          </div>
        </div>
      </section>

      <section className="relative flex min-h-[72vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(126,96,255,0.16),transparent_42%)]" />
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">
            The dial keeps turning
          </p>
          <h2 className="mt-5 text-5xl font-medium tracking-[-0.05em] sm:text-7xl">
            Present day.
          </h2>
          <p className="mt-5 text-white/45">Your story continues from here.</p>
          <ButtonLink href="/upload" className="mt-9">
            Add a new memory
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
