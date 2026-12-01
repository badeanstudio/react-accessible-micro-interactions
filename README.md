# ⚡ Accessible React Micro-Interactions (Starter Free) — WCAG 2.2 AA & EAA Ready

<p align="center">
  <img src="./demos/magnetic-button.gif" alt="Accessible Magnetic Button with Framer Motion spring physics" width="48%" />
  <img src="./demos/download-button.gif" alt="Tactile Download Button state machine" width="48%" />
</p>

<p align="center">
  <strong>Production-grade, copy-paste React 19 & Next.js 15 micro-interactions that pass real accessibility audits.</strong><br/>
  Built with <strong>Tailwind CSS</strong> + <strong>Framer Motion v12</strong>. Zero opaque npm wrappers. Strict TypeScript.
</p>

<p align="center">
  <a href="https://badean.gumroad.com/l/interaction-kit?utm_source=github&utm_medium=readme_badge&utm_campaign=starter_free"><img src="https://img.shields.io/badge/Download_Free_ZIP-Gumroad-E6BE8A?style=for-the-badge&logo=gumroad&logoColor=black" alt="Free Download on Gumroad" /></a>
  <a href="https://badean.gumroad.com/l/micro-interactions-kit?utm_source=github&utm_medium=readme_badge&utm_campaign=full_pro_kit"><img src="https://img.shields.io/badge/Explore_Full_40+_Pro_Kit-Badean_Studio-12100E?style=for-the-badge&borderColor=E6BE8A" alt="Full 40+ Components Pro Suite" /></a>
</p>

---

## Why Most "Animated UI" Breaks in Production

Most copy-paste animation snippets look great in a 5-second Twitter video, then fail immediately in real SaaS apps:
- ❌ **Keyboard focus traps & moving targets:** Magnetic effects fight keyboard focus rings (`WCAG 2.4.7`).
- ❌ **Vestibular triggers:** Hardcoded spring physics ignore OS `prefers-reduced-motion` settings (`WCAG 2.3.3` / **European Accessibility Act — Directive EU 2019/882**).
- ❌ **Silent state transitions:** Async buttons morph icons visually while announcing nothing to screen readers (`WCAG 4.1.3`).

Every component in this starter kit solves those edge cases in **a single self-contained `.tsx` file**.

---

## 📦 Included Free Components (Commercial-Use Friendly)

| Component | File | Key Engineering Details |
| :--- | :--- | :--- |
| **`MagneticButton`** | `src/components/ui/buttons/MagneticButton.tsx` | Spring-physics cursor pull + inner 3D text/icon parallax. **Automatically locks position on `:focus-visible`** for keyboard stability and falls back to instant opacity under `prefers-reduced-motion`. |
| **`DownloadButton`** | `src/components/ui/buttons/DownloadButton.tsx` | Tactile state machine (`idle` → `downloading` circular progress → `complete` / `error`). Supports real `Promise` API streams, manual `0-100` progress, and polite `aria-live` announcements. |

---

## 🚀 Quick Start (Copy & Paste in 60 Seconds)

### 1. Install Peer Dependency

```bash
npm install framer-motion
```

### 2. Copy Token Layer & Component

1. Copy `src/styles/tokens.css` into your project (`light-dark()` semantic tokens with verified `>= 4.5:1` contrast).
2. Copy `MagneticButton.tsx` or `DownloadButton.tsx` into `src/components/ui/`.

### 3. Drop Into Any Next.js / React Page

```tsx
"use client";

import { MagneticButton } from "@/components/ui/MagneticButton";
import { DownloadButton } from "@/components/ui/DownloadButton";

export default function HeroActions() {
  return (
    <div className="flex flex-wrap items-center gap-4 p-8">
      <MagneticButton
        label="Launch Workspace"
        variant="gradient"
        size="lg"
        magneticStrength={0.35}
        enableInnerParallax
      />

      <DownloadButton
        fileName="Architecture_Whitepaper.pdf"
        fileSize="3.8 MB"
        label="Download Specs"
        onDownload={async () => {
          await new Promise((r) => setTimeout(r, 1800));
        }}
      />
    </div>
  );
}
```

---

## ♿ Built for the European Accessibility Act (EAA) & WCAG 2.2 AA

- **Dual-Ring High-Visibility Focus (`WCAG 2.4.7` & `2.4.13`)**: Visible across both dark and light surfaces.
- **Unconditional `prefers-reduced-motion` (`WCAG 2.3.3`)**: Automatically disables spring translations for motion-sensitive users.
- **1-File Rebranding (`tokens.css`)**: Zero hardcoded hex values inside `.tsx` files. Swap your brand palette in 30 seconds.

---

## 🔥 Need the Full Production Ecosystem?

If these 2 starter components save you time, explore our complete commercial suites crafted by **Badean Digital Studio**:

1. **[Micro-Interactions Pro Kit (40+ Components)](https://badean.gumroad.com/l/micro-interactions-kit?utm_source=github&utm_medium=readme_footer&utm_campaign=micro_kit)** — `CommandPalette (⌘K)`, `OTPInput`, `HoldToConfirmButton`, `GlareCard`, `MorphingNavbar`, `DataTable`, `BentoGrid`, `PricingTable`, and 32+ more WCAG 2.2 AA components.
2. **[Accessible & OWASP-Hardened Agent UI Kit (24 AI Components + 3 Templates)](https://badean.gumroad.com/l/agent-ui-kit?utm_source=github&utm_medium=readme_footer&utm_campaign=agent_kit)** — Human-in-the-loop `ApprovalGate`, secret-redacting `ToolCallCard`, zero-`innerHTML` `StreamingMarkdown`, `ReasoningDisclosure`, and multi-agent consoles engineered for **OWASP Top 10 for LLM (2025)**.

---

## 📄 License

The 2 components in this repository (`MagneticButton.tsx` and `DownloadButton.tsx`) are provided under the **Badean Studio Starter Free License**: free for unlimited personal and commercial applications (no reselling or redistribution in competing UI kits). See [`LICENSE.txt`](./LICENSE.txt) for details.

