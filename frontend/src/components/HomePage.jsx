import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Contact } from "./Contact";
import { Dashboard } from "./Dashboard";
import { ErrorBoundary } from "./ErrorBoundary";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { Skills } from "./Skills";

const LazyMapCard = lazy(() =>
  import("./MapCard").then((mod) => ({ default: mod.MapCard })),
);

function MapCardPlaceholder() {
  return (
    <article
      className="homepage-map rounded-xl p-5 md:col-span-2 lg:col-span-1"
      aria-label="Manila location map"
    >
      <div className="homepage-map__canvas flex items-center justify-center">
        <span className="font-mono text-xs" style={{ color: "var(--ctp-subtext0)" }}>
          Manila, Philippines (14.60° N, 120.98° E)
        </span>
      </div>
    </article>
  );
}

function DeferredMapCard() {
  const sentinelRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || shouldLoad || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={sentinelRef} className="contents">
      <ErrorBoundary fallback={<MapCardPlaceholder />}>
        {shouldLoad ? (
          <Suspense fallback={<MapCardPlaceholder />}>
            <LazyMapCard />
          </Suspense>
        ) : (
          <MapCardPlaceholder />
        )}
      </ErrorBoundary>
    </div>
  );
}

export default function HomePage({ onOpenChat, onNavigate }) {
  useEffect(() => {
    document.title = "Aaron Arada — AI & Full-Stack Software Engineer";
  }, []);

  return (
    <main id="main-content">
      <Hero onNavigate={onNavigate} />
      <Projects onOpenChat={onOpenChat} onNavigate={onNavigate} />
      <Skills />
      <section
        id="contact"
        className="homepage-dashboard-contact bg-[var(--ctp-base)] px-6 py-14"
        aria-label="Dashboard and contact"
      >
        <div className="homepage-bottom-grid mx-auto max-w-6xl">
          <Dashboard />
          <Contact />
          <DeferredMapCard />
        </div>
      </section>
    </main>
  );
}
