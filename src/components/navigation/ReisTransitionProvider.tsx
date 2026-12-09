"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Stage = "idle" | "swoop" | "lock" | "zoom" | "fade";

export function ReisTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("idle");
  const active = useRef(false);
  const zoomed = useRef(false);
  const reducedMotion = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const later = useCallback((callback: () => void, delay: number) => {
    timers.current.push(setTimeout(callback, delay));
  }, []);

  const finish = useCallback(() => {
    active.current = false;
    zoomed.current = false;
    reducedMotion.current = false;
    setStage("idle");
  }, []);

  const beginTransition = useCallback((destination: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (active.current) {
      clearTimers();
      router.push(destination);
      setStage("fade");
      later(finish, 200);
      return;
    }

    active.current = true;
    zoomed.current = false;
    reducedMotion.current = reduced;
    setStage(reduced ? "lock" : "swoop");
    if (reduced) {
      later(() => router.push(destination), 100);
      later(() => setStage("fade"), 100);
      later(finish, 200);
      return;
    }

    later(() => setStage("lock"), 380);
    later(() => {
      zoomed.current = true;
      setStage("zoom");
    }, 520);
    later(() => router.push(destination), 1020);
    later(() => setStage("fade"), 1050);
    later(finish, 1250);
  }, [clearTimers, finish, later, router]);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || !(event.target instanceof Element)
      ) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download") || anchor.hasAttribute("data-no-transition")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      event.preventDefault();
      beginTransition(`${url.pathname}${url.search}${url.hash}`);
    };
    document.addEventListener("click", onDocumentClick, true);
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      clearTimers();
    };
  }, [beginTransition, clearTimers]);

  const motionProps = stage === "swoop"
    ? {
        initial: { x: "45vw", y: "-35vh", rotate: 14, scale: 0.25, opacity: 0 },
        animate: { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 },
        transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const },
      }
    : stage === "zoom"
      ? {
          animate: { x: 0, y: 0, rotate: 0, scale: 42, opacity: 1 },
          transition: { duration: 0.53, ease: [0.55, 0, 1, 0.45] as const },
        }
      : stage === "fade"
        ? {
            animate: { x: 0, y: 0, rotate: 0, scale: zoomed.current ? 42 : 1, opacity: 1 },
            transition: { duration: 0.2, ease: "easeOut" as const },
          }
        : {
            animate: { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 },
            transition: { duration: 0, ease: "linear" as const },
          };

  return (
    <>
      {children}
      {stage !== "idle" && (
        <motion.div
          className="reis-transition-overlay"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === "fade" ? 0 : 1 }}
          transition={{ duration: reducedMotion.current ? 0.1 : 0.16, ease: "easeOut" }}
        >
          <motion.div className={`reis-portal-figure${stage === "lock" ? " is-locked" : ""}`} style={{ transformOrigin: "44.5% 31.5%" }} {...motionProps}>
            <Image src="/reis-mascot.png" alt="" fill priority unoptimized sizes="(max-width: 640px) 85vw, 420px" className="reis-portal-image" />
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
