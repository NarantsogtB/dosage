"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { Box } from "./place-card";
import TourCard from "./TourCard";
import { markTourDone, useTourDone } from "./tour-store";
import { TOUR_STEPS, type TourStep } from "./tour-steps";
import { findTarget, useTargetBox } from "./use-tour-target";

/** Layout тогтож (desktop бие mount болж) дуусахыг хүлээнэ. */
const START_DELAY_MS = 600;
/** Тодруулгын элементээс гадагш зай. */
const PAD = 6;

const NONE: readonly TourStep[] = [];

const visibleSteps = (): readonly TourStep[] => TOUR_STEPS.filter((step) => findTarget(step.target));

/** Анх удаа: харагдаж буй алхмуудыг цуглуулна. «Дахиж харуулахгүй» дарсан бол хоосон. */
const useTourSteps = () => {
  const done = useTourDone();
  const [steps, setSteps] = useState<readonly TourStep[]>(NONE);
  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setSteps(visibleSteps()), START_DELAY_MS);
    return () => clearTimeout(timer);
  }, [done]);
  const close = useCallback(() => setSteps(NONE), []);
  return { steps: done ? NONE : steps, close };
};

const useEscape = (onEscape: () => void) => {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onEscape();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onEscape]);
};

/** Тодруулсан элемент дээр дарвал зааврыг (энэ удаа) хаагаад дарсан үйлдэл нь хэвээр ажиллана. */
const useCloseOnTarget = (target: string, onClose: () => void) => {
  useEffect(() => {
    const el = findTarget(target);
    if (!el) return;
    el.addEventListener("click", onClose);
    return () => el.removeEventListener("click", onClose);
  }, [target, onClose]);
};

const holeOf = (box: Box) => ({ top: box.top - PAD, left: box.left - PAD, width: box.width + 2 * PAD, height: box.height + 2 * PAD });

/** Элементийг тойруулсан «нүх» — эргэн тойрон бараан, элемент өөрөө тод харагдана. Дарагдахгүй (pointer-events-none). */
const Spotlight = ({ box }: { readonly box: Box }) => (
  <div
    aria-hidden
    className="outline-primary pointer-events-none absolute rounded-2xl shadow-[0_0_0_9999px_var(--scrim)] outline-2"
    style={holeOf(box)}
  />
);

/**
 * Нүхний эргэн тойрны 4 тэгш өнцөгт: ард нь дарагдахгүй. Нүх өөрөө нээлттэй —
 * тодруулсан элементийг (жишээ нь «Жин оруулах») шууд дарж болно.
 */
const Blockers = ({ box }: { readonly box: Box }) => {
  const hole = holeOf(box);
  const bottom = hole.top + hole.height;
  const rects = [
    { top: 0, left: 0, right: 0, height: Math.max(hole.top, 0) },
    { top: bottom, left: 0, right: 0, bottom: 0 },
    { top: hole.top, left: 0, width: Math.max(hole.left, 0), height: hole.height },
    { top: hole.top, left: hole.left + hole.width, right: 0, height: hole.height },
  ];
  return rects.map((style, i) => <div key={i} aria-hidden className="pointer-events-auto absolute" style={style} />);
};

const Highlight = ({ box, children }: { readonly box: Box; readonly children: ReactNode }) => (
  <>
    <Spotlight box={box} />
    <Blockers box={box} />
    {children}
  </>
);

const TourView = ({ steps, onClose }: { readonly steps: readonly TourStep[]; readonly onClose: () => void }) => {
  const [index, setIndex] = useState(0);
  const step = steps[index]!;
  const box = useTargetBox(step.target);
  useEscape(onClose);
  useCloseOnTarget(step.target, onClose);
  const finish = () => {
    markTourDone();
    onClose();
  };
  const go = (delta: number) => setIndex((current) => current + delta);
  return (
    /* Бүтэн дэлгэцийн давхарга: тодруулсан элементээс бусад нь дарагдахгүй. */
    <div className="pointer-events-none fixed inset-0 z-50 print:hidden">
      {box ? (
        <Highlight box={box}>
          <TourCard step={step} index={index} total={steps.length} box={box} onStep={go} onFinish={finish} onClose={onClose} />
        </Highlight>
      ) : (
        <div aria-hidden className="bg-scrim pointer-events-auto absolute inset-0" />
      )}
    </div>
  );
};

/**
 * «Хэрхэн ашиглах» заавар (onboarding tour). Анх орсон хэрэглэгчид тооцоолуурын хуудсанд
 * алхам алхмаар гол элементүүдийг тодруулж харуулна. «Дахиж харуулахгүй» / «Ойлголоо» →
 * `localStorage`; «×» / Esc → зөвхөн энэ удаа. Тохиргооноос дахин эхлүүлнэ (`resetTour`).
 */
export default function Tour() {
  const { steps, close } = useTourSteps();
  if (steps.length === 0) return null;
  return <TourView steps={steps} onClose={close} />;
}
