"use client";

import React, {
  forwardRef,
  useState,
  useRef,
  useCallback,
  useEffect,
  useId,
  type ReactNode,
} from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
} from "framer-motion";

/**
 * Possible visual states of the download button.
 */
export type DownloadStatus = "idle" | "downloading" | "success" | "error";

/**
 * Visual color variants tailored for high contrast and brand themes.
 */
export type DownloadButtonVariant = "primary" | "secondary" | "neutral";

/**
 * Sizing options for the component.
 */
export type DownloadButtonSize = "sm" | "md" | "lg";

export interface DownloadButtonProps
  extends Omit<HTMLMotionProps<"button">, "onClick" | "children"> {
  /**
   * Name of the file being downloaded (e.g. "design-system-2025.zip").
   * Significantly improves accessibility by announcing the exact file name to screen readers.
   */
  fileName?: string;

  /**
   * Optional file size metadata to display (e.g. "14.2 MB").
   */
  fileSize?: string;

  /**
   * Primary label in the idle state.
   * @default "Download file"
   */
  label?: string;

  /**
   * Label displayed while the download/progress is in progress.
   * @default "Downloading..."
   */
  loadingLabel?: string;

  /**
   * Label displayed upon successful completion.
   * @default "Download complete!"
   */
  successLabel?: string;

  /**
   * Label displayed when an error occurs.
   * @default "Download failed"
   */
  errorLabel?: string;

  /**
   * Controlled download progress (0 to 100).
   * If omitted, the button runs an out-of-the-box smooth simulation or waits for `onDownload` promise resolution.
   */
  progress?: number;

  /**
   * Async handler executing the real download request.
   * When it resolves, state transitions to "success". If it throws, state transitions to "error".
   */
  onDownload?: () => Promise<void> | void;

  /**
   * Callback fired upon successful download completion.
   */
  onSuccess?: () => void;

  /**
   * Callback fired if the download handler encounters an error.
   */
  onError?: (error: unknown) => void;

  /**
   * Time in milliseconds before resetting back to the idle state.
   * Pass `false` to keep the success state active permanently until unmounted.
   * @default 4000
   */
  resetDelay?: number | false;

  /**
   * Visual theme variant.
   * @default "primary"
   */
  variant?: DownloadButtonVariant;

  /**
   * Button dimensions.
   * @default "md"
   */
  size?: DownloadButtonSize;

  /**
   * Extra Tailwind CSS utility classes for the outer button container.
   */
  className?: string;

  /**
   * Optional custom children to replace the idle text label.
   */
  children?: ReactNode;
}

// -------------------------------------------------------------
// Size and Variant Styles (conforming to WCAG AA >= 4.5:1 text, >= 3:1 UI)
// -------------------------------------------------------------
const SIZE_CLASSES = {
  sm: {
    container: "min-h-[2.5rem] px-3.5 py-1.5 text-xs gap-2 rounded-lg",
    icon: "w-4 h-4",
    text: "text-xs font-semibold",
  },
  md: {
    container: "min-h-[3rem] px-5 py-2.5 text-sm gap-2.5 rounded-xl",
    icon: "w-5 h-5",
    text: "text-sm font-semibold tracking-wide",
  },
  lg: {
    container: "min-h-[3.5rem] px-6 py-3 text-base gap-3 rounded-2xl",
    icon: "w-6 h-6",
    text: "text-base font-semibold tracking-wide",
  },
} satisfies Record<DownloadButtonSize, { container: string; icon: string; text: string }>;

const VARIANT_STYLES = {
  primary: {
    idle: {
      bg: "bg-slate-900 hover:bg-slate-800 active:scale-[0.98]",
      border: "border-slate-800 dark:border-slate-700 shadow-md shadow-slate-950/20",
      text: "text-white",
      ring: "focus-visible:ring-sky-400 dark:focus-visible:ring-sky-400 focus-visible:border-sky-400",
    },
    downloading: {
      bg: "bg-slate-900",
      border: "border-sky-500/80 shadow-inner",
      text: "text-white",
      ring: "focus-visible:ring-sky-400",
    },
    success: {
      bg: "bg-emerald-600 hover:bg-emerald-500",
      border: "border-emerald-700 dark:border-emerald-500 shadow-md shadow-emerald-950/20",
      text: "text-white",
      ring: "focus-visible:ring-emerald-400 dark:focus-visible:ring-emerald-400 focus-visible:border-emerald-400",
    },
    error: {
      bg: "bg-rose-700 hover:bg-rose-600",
      border: "border-rose-800 dark:border-rose-500 shadow-md shadow-rose-950/20",
      text: "text-white",
      ring: "focus-visible:ring-rose-400 dark:focus-visible:ring-rose-400 focus-visible:border-rose-400",
    },
  },
  secondary: {
    idle: {
      bg: "bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 active:scale-[0.98]",
      border: "border-slate-300 dark:border-slate-700 shadow-sm",
      text: "text-slate-900 dark:text-slate-100",
      ring: "focus-visible:ring-indigo-500 dark:focus-visible:ring-indigo-300 focus-visible:border-indigo-500",
    },
    downloading: {
      bg: "bg-slate-50 dark:bg-slate-900",
      border: "border-slate-400 dark:border-slate-600",
      text: "text-slate-900 dark:text-slate-100",
      ring: "focus-visible:ring-indigo-500",
    },
    success: {
      bg: "bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60",
      border: "border-emerald-600 dark:border-emerald-500",
      text: "text-emerald-900 dark:text-emerald-200",
      ring: "focus-visible:ring-emerald-500 focus-visible:border-emerald-600",
    },
    error: {
      bg: "bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/60",
      border: "border-rose-600 dark:border-rose-500",
      text: "text-rose-900 dark:text-rose-200",
      ring: "focus-visible:ring-rose-500 focus-visible:border-rose-600",
    },
  },
  neutral: {
    idle: {
      bg: "bg-slate-800 hover:bg-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 active:scale-[0.98]",
      border: "border-slate-700 dark:border-slate-600 shadow-md",
      text: "text-slate-100 dark:text-slate-100",
      ring: "focus-visible:ring-cyan-400 dark:focus-visible:ring-cyan-300 focus-visible:border-cyan-400",
    },
    downloading: {
      bg: "bg-slate-850 dark:bg-slate-900",
      border: "border-slate-600",
      text: "text-slate-100",
      ring: "focus-visible:ring-cyan-400",
    },
    success: {
      bg: "bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500",
      border: "border-emerald-600 dark:border-emerald-400",
      text: "text-white",
      ring: "focus-visible:ring-emerald-400 focus-visible:border-emerald-400",
    },
    error: {
      bg: "bg-rose-700 hover:bg-rose-600 dark:bg-rose-600 dark:hover:bg-rose-500",
      border: "border-rose-600 dark:border-rose-400",
      text: "text-white",
      ring: "focus-visible:ring-rose-400 focus-visible:border-rose-400",
    },
  },
} satisfies Record<
  DownloadButtonVariant,
  Record<DownloadStatus, { bg: string; border: string; text: string; ring: string }>
>;

/**
 * DownloadButton — Premium morphing micro-interaction button.
 *
 * Built with strict accessibility directives (European Accessibility Act & WCAG 2.2 AA):
 * 1. Color Independence (WCAG 1.4.1): Distinct geometric shapes for every state (arrow, ring, checkmark, triangle).
 * 2. Screen Reader Live Region (WCAG 4.1.3 & 1.3.1): Integrated polite live announcements for status updates.
 * 3. Motion Preference (WCAG 2.3.3): Automatically adapts to `prefers-reduced-motion` using graceful opacity fades.
 * 4. High-Visibility Dual Focus Ring (WCAG 2.4.7 & 2.4.11): Clear keyboard indicator for accessibility.
 * 5. Elastic Zoom Safety (WCAG 1.4.4 & 1.4.10): Resilient at 200% and 400% zoom without clipping.
 */
export const DownloadButton = forwardRef<HTMLButtonElement, DownloadButtonProps>(
  function DownloadButton(
    {
      fileName,
      fileSize,
      label = "Download file",
      loadingLabel = "Downloading...",
      successLabel = "Download complete!",
      errorLabel = "Download failed",
      progress: controlledProgress,
      onDownload,
      onSuccess,
      onError,
      resetDelay = 4000,
      variant = "primary",
      size = "md",
      disabled = false,
      className = "",
      children,
      ...buttonProps
    },
    ref
  ) {
    const [status, setStatus] = useState<DownloadStatus>("idle");
    const [internalProgress, setInternalProgress] = useState<number>(0);
    const [liveAnnouncement, setLiveAnnouncement] = useState<string>("");

    const shouldReduceMotion = useReducedMotion();
    const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const simulationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const liveRegionId = useId();

    // Compute effective progress (controlled vs simulated)
    const currentProgress = controlledProgress !== undefined ? controlledProgress : internalProgress;

    // Clean up any pending timers on unmount
    useEffect(() => {
      return () => {
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
        if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
      };
    }, []);

    const handleSuccessTransition = useCallback(() => {
      setStatus("success");
      const announcement = fileName
        ? `Download of ${fileName} completed successfully.`
        : "Download completed successfully.";
      setLiveAnnouncement(announcement);

      if (onSuccess) onSuccess();

      if (resetDelay !== false && resetDelay > 0) {
        resetTimerRef.current = setTimeout(() => {
          setStatus("idle");
          setInternalProgress(0);
          setLiveAnnouncement("Download button is ready again.");
        }, resetDelay);
      }
    }, [fileName, onSuccess, resetDelay]);

    const handleErrorTransition = useCallback(
      (err: unknown) => {
        setStatus("error");
        const announcement = fileName
          ? `Error downloading ${fileName}. Press to retry.`
          : "Download failed. Press to retry.";
        setLiveAnnouncement(announcement);

        if (onError) onError(err);

        if (resetDelay !== false && resetDelay > 0) {
          resetTimerRef.current = setTimeout(() => {
            setStatus("idle");
            setInternalProgress(0);
          }, resetDelay);
        }
      },
      [fileName, onError, resetDelay]
    );

    // Synchronize state when controlledProgress reaches 100%
    useEffect(() => {
      if (controlledProgress !== undefined && status === "downloading") {
        if (controlledProgress >= 100) {
          handleSuccessTransition();
        }
      }
    }, [controlledProgress, status, handleSuccessTransition]);

    const startSimulation = useCallback(() => {
      setInternalProgress(0);
      const steps = [16, 34, 56, 78, 92, 100];
      let stepIndex = 0;

      simulationIntervalRef.current = setInterval(() => {
        stepIndex += 1;
        const nextStep = steps[stepIndex];
        if (stepIndex < steps.length && nextStep !== undefined) {
          setInternalProgress(nextStep);
        } else {
          if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
          handleSuccessTransition();
        }
      }, 280);
    }, [handleSuccessTransition]);

    const handleClick = async () => {
      if (status === "downloading" || disabled) return;

      // Retry behavior on error
      if (status === "error") {
        setStatus("idle");
      }

      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);

      setStatus("downloading");
      const startMsg = fileName
        ? `Starting download of ${fileName}...`
        : "Starting download...";
      setLiveAnnouncement(startMsg);

      if (onDownload) {
        try {
          await onDownload();
          if (controlledProgress === undefined) {
            handleSuccessTransition();
          }
        } catch (err) {
          handleErrorTransition(err);
        }
      } else if (controlledProgress === undefined) {
        // Default seamless simulation for instant testing
        startSimulation();
      }
    };

    const currentStyles = VARIANT_STYLES[variant][status];
    const sizeConfig = SIZE_CLASSES[size];

    const transitionConfig: Transition = shouldReduceMotion
      ? { duration: 0.1 }
      : { type: "spring" as const, stiffness: 450, damping: 28 };

    return (
      <>
        {/* Off-screen live region for prompt, non-intrusive screen reader updates */}
        <div
          id={liveRegionId}
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {liveAnnouncement}
        </div>

        <motion.button
          ref={ref}
          type="button"
          layout={!shouldReduceMotion}
          onClick={handleClick}
          disabled={disabled || status === "downloading"}
          aria-busy={status === "downloading"}
          aria-disabled={disabled || status === "downloading"}
          aria-describedby={buttonProps["aria-describedby"]}
          className={[
            "relative isolate inline-flex items-center justify-center overflow-hidden border font-medium select-none",
            "transition-all duration-150",
            // High-visibility dual focus ring & tactile scale (WCAG 2.4.7, 2.4.11 & 2.4.13)
            "focus-visible:ring-4 focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950 focus-visible:z-20 focus-visible:scale-[1.03]",
            sizeConfig.container,
            currentStyles.bg,
            currentStyles.border,
            currentStyles.text,
            currentStyles.ring,
          disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...buttonProps}
      >
        {/* Dynamic progress fill overlay */}
        {status === "downloading" && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 bg-sky-500/25 dark:bg-sky-400/25 pointer-events-none"
            initial={{ width: "0%" }}
            animate={{ width: `${Math.min(100, Math.max(0, currentProgress))}%` }}
            transition={shouldReduceMotion ? { duration: 0.05 } : { ease: "easeOut", duration: 0.25 }}
          />
        )}

        <AnimatePresence mode="wait" initial={false}>
          {/* ----------------- STATE: IDLE ----------------- */}
          {status === "idle" && (
            <motion.span
              key="state-idle"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={transitionConfig}
              className="inline-flex items-center justify-center gap-2.5 z-10 w-full"
            >
              <DownloadArrowIcon
                className={sizeConfig.icon}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
              <span className={sizeConfig.text}>
                {children ?? label}
              </span>
              {fileSize && (
                <span
                  aria-hidden="true"
                  className="ml-1 px-1.5 py-0.5 rounded text-[0.6875rem] font-mono uppercase bg-slate-950/10 dark:bg-white/10 opacity-80"
                >
                  {fileSize}
                </span>
              )}
            </motion.span>
          )}

          {/* ------------- STATE: DOWNLOADING ------------- */}
          {status === "downloading" && (
            <motion.span
              key="state-downloading"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              transition={transitionConfig}
              className="inline-flex items-center justify-center gap-2.5 z-10 w-full"
            >
              <RadialProgressSpinner
                progress={currentProgress}
                className={sizeConfig.icon}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
              <span className={sizeConfig.text}>
                {loadingLabel}
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-xs tabular-nums opacity-90 min-w-[2.5rem] text-right"
              >
                {Math.round(currentProgress)}%
              </span>
            </motion.span>
          )}

          {/* ---------------- STATE: SUCCESS ---------------- */}
          {status === "success" && (
            <motion.span
              key="state-success"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              transition={transitionConfig}
              className="inline-flex items-center justify-center gap-2.5 z-10 w-full"
            >
              <CheckmarkShapeIcon
                className={sizeConfig.icon}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
              <span className={sizeConfig.text}>
                {successLabel}
              </span>
            </motion.span>
          )}

          {/* ----------------- STATE: ERROR ----------------- */}
          {status === "error" && (
            <motion.span
              key="state-error"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={transitionConfig}
              className="inline-flex items-center justify-center gap-2 z-10 w-full"
            >
              <WarningTriangleIcon className={sizeConfig.icon} />
              <span className={sizeConfig.text}>
                {errorLabel}
              </span>
              <span
                aria-hidden="true"
                className="text-[0.6875rem] underline opacity-90 ml-1"
              >
                (Retry)
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
});

DownloadButton.displayName = "DownloadButton";

// ============================================================================
// Semantic SVG Iconography with Distinct Geometric Shapes (WCAG 1.4.1)
// ============================================================================

/**
 * Arrow icon moving downward into a tray to invite user interaction.
 */
function DownloadArrowIcon({
  className = "w-5 h-5",
  shouldReduceMotion = false,
}: {
  className?: string;
  shouldReduceMotion?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Fixed bottom tray */}
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      {/* Subtle animated arrow */}
      <motion.g
        animate={
          shouldReduceMotion
            ? { y: 0 }
            : {
                y: [0, 2, 0],
                transition: {
                  repeat: Infinity,
                  repeatDelay: 2.2,
                  duration: 1,
                  ease: "easeInOut",
                },
              }
        }
      >
        <line x1="12" y1="3" x2="12" y2="15" />
        <polyline points="7 10 12 15 17 10" />
      </motion.g>
    </svg>
  );
}

/**
 * High-precision circular SVG progress ring for the downloading state.
 */
function RadialProgressSpinner({
  progress,
  className = "w-5 h-5",
  shouldReduceMotion = false,
}: {
  progress: number;
  className?: string;
  shouldReduceMotion?: boolean;
}) {
  const radius = 9;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (Math.min(100, Math.max(0, progress)) / 100) * circumference;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 24 24"
        className="w-full h-full -rotate-90 transform"
        aria-hidden="true"
        focusable="false"
      >
        {/* Background track circle */}
        <circle
          cx="12"
          cy="12"
          r={radius}
          className="stroke-current opacity-20"
          strokeWidth="2.8"
          fill="none"
        />
        {/* Animated dynamic progress stroke */}
        <motion.circle
          cx="12"
          cy="12"
          r={radius}
          className="stroke-current"
          strokeWidth="2.8"
          strokeDasharray={circumference}
          strokeLinecap="round"
          fill="none"
          initial={false}
          animate={{ strokeDashoffset: strokeOffset }}
          transition={
            shouldReduceMotion
              ? { duration: 0.05 }
              : { ease: "easeOut", duration: 0.25 }
          }
        />
      </svg>
      {/* Centered micro-arrow icon */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-2.5 h-2.5 absolute stroke-current opacity-80"
        aria-hidden="true"
      >
        <line x1="12" y1="6" x2="12" y2="16" />
        <polyline points="8 12 12 16 16 12" />
      </svg>
    </div>
  );
}

/**
 * Confirmation checkmark icon drawn with smooth vector pathLength animation.
 * Enclosed inside a circle to provide clear non-color visual feedback (WCAG 1.4.1).
 */
function CheckmarkShapeIcon({
  className = "w-5 h-5",
  shouldReduceMotion = false,
}: {
  className?: string;
  shouldReduceMotion?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Outer bounding circle */}
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0.05 }
            : { duration: 0.4, ease: "easeOut" }
        }
      />
      {/* Inner checkmark path */}
      <motion.path
        d="m7.5 12.5 3 3 6-6.5"
        initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0.05 }
            : { duration: 0.35, delay: 0.15, ease: "easeInOut" }
        }
      />
    </svg>
  );
}

/**
 * Geometric warning triangle icon for non-color error notification.
 */
function WarningTriangleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <circle cx="12" cy="17" r="0.5" fill="currentColor" strokeWidth="1" />
    </svg>
  );
}

export default DownloadButton;
