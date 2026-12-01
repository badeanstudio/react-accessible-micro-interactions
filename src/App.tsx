import { useState, useEffect } from "react";
import { MagneticButton } from "./components/ui/buttons/MagneticButton";
import { DownloadButton } from "./components/ui/buttons/DownloadButton";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <main className="min-h-screen bg-theme-bg text-theme-text px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-theme-border pb-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-theme-muted">
              Badean Digital Studio — Starter Free
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              Accessible React Micro-Interactions
            </h1>
            <p className="mt-1 text-sm text-theme-muted">
              WCAG 2.2 AA &amp; European Accessibility Act (EAA) ready. Try Tab navigation and{" "}
              <code className="font-mono text-xs">prefers-reduced-motion</code>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            className="rounded-lg border border-theme-border bg-theme-surface px-4 py-2 text-sm font-medium text-theme-text transition-colors hover:bg-theme-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary"
          >
            Theme: {theme === "dark" ? "Dark" : "Light"}
          </button>
        </header>

        <section className="space-y-4 rounded-2xl border border-theme-border bg-theme-surface p-8">
          <div>
            <h2 className="text-lg font-semibold">1. MagneticButton</h2>
            <p className="text-sm text-theme-muted">
              Spring-physics cursor pull + inner 3D parallax. Locks position on{" "}
              <code className="font-mono text-xs">:focus-visible</code> so keyboard focus rings never drift.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <MagneticButton
              label="Launch Workspace"
              variant="gradient"
              size="lg"
              icon="sparkle"
              magneticStrength={0.35}
              enableInnerParallax
            />
            <MagneticButton
              label="Primary Action"
              variant="primary"
              size="md"
              icon="arrow-up-right"
            />
            <MagneticButton
              label="Outline"
              variant="outline"
              size="md"
              icon="magnet"
            />
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-theme-border bg-theme-surface p-8">
          <div>
            <h2 className="text-lg font-semibold">2. DownloadButton</h2>
            <p className="text-sm text-theme-muted">
              Tactile 4-stage state machine (idle → downloading → success / error) with{" "}
              <code className="font-mono text-xs">aria-live</code> screen reader announcements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <DownloadButton
              fileName="Architecture_Whitepaper.pdf"
              fileSize="3.8 MB"
              label="Download Specs"
              variant="primary"
              onDownload={async () => {
                await new Promise((resolve) => setTimeout(resolve, 1800));
              }}
            />
            <DownloadButton
              fileName="Tokens_Reference.css"
              fileSize="12 KB"
              label="Simulate Error"
              variant="secondary"
              onDownload={async () => {
                await new Promise((_, reject) =>
                  setTimeout(() => reject(new Error("Network timeout")), 900)
                );
              }}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

