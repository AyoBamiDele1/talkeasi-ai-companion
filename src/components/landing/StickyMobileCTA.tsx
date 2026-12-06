import { useEffect, useState } from "react";

interface StickyMobileCTAProps {
  onStartTrial: () => void;
}

// Mobile-only bottom bar: appears after scrolling past the hero, hides when the final CTA is on screen.
const StickyMobileCTA = ({ onStartTrial }: StickyMobileCTAProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const target = document.getElementById("final-cta");
    let observer: IntersectionObserver | undefined;
    if (target) {
      observer = new IntersectionObserver(([entry]) => setFinalVisible(entry.isIntersecting), { threshold: 0.1 });
      observer.observe(target);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const show = scrolled && !finalVisible;

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-[hsl(var(--section-divider))] bg-[hsl(var(--section-base)/0.92)] px-4 pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 text-[13px] text-muted-foreground">
          <span className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-primary shadow-[0_0_0_4px_hsl(var(--primary)/0.2)]" />
          <span className="truncate">Nova is ready · 2 min free</span>
        </div>
        <button
          onClick={onStartTrial}
          tabIndex={show ? 0 : -1}
          className="shrink-0 rounded-full bg-primary px-5 py-3 text-[14px] font-bold text-primary-foreground shadow-[0_8px_22px_hsl(var(--primary)/0.35)]"
        >
          Talk free now
        </button>
      </div>
    </div>
  );
};

export default StickyMobileCTA;
