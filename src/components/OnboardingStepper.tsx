import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Check,
  Clock,
  Code2,
  Layers,
  Radio,
  X
} from "lucide-react";
import { AppModule, ONBOARDING_STEPS, OnboardingStep } from "../data/onboardingContent";

interface OnboardingStepperProps {
  isOpen: boolean;
  onComplete: (targetModule?: AppModule) => void;
  onSkip: () => void;
}

function StepIcon({ icon, className }: { icon: OnboardingStep["icon"]; className?: string }) {
  switch (icon) {
    case "brain":
      return <BrainCircuit className={className} />;
    case "clock":
      return <Clock className={className} />;
    case "code":
      return <Code2 className={className} />;
    case "radio":
      return <Radio className={className} />;
    case "layers":
    default:
      return <Layers className={className} />;
  }
}

export default function OnboardingStepper({
  isOpen,
  onComplete,
  onSkip
}: OnboardingStepperProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const totalSteps = ONBOARDING_STEPS.length;
  const currentStep = ONBOARDING_STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;
  const progressPercent = Math.round(((stepIndex + 1) / totalSteps) * 100);

  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
      setDirection(1);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSkip();
      } else if (e.key === "ArrowRight") {
        if (stepIndex < totalSteps - 1) {
          setDirection(1);
          setStepIndex((prev) => prev + 1);
        }
      } else if (e.key === "ArrowLeft") {
        if (stepIndex > 0) {
          setDirection(-1);
          setStepIndex((prev) => prev - 1);
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, stepIndex, totalSteps, onSkip]);

  const goToStep = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= totalSteps || nextIndex === stepIndex) return;
    setDirection(nextIndex > stepIndex ? 1 : -1);
    setStepIndex(nextIndex);
  };

  const handleNext = () => {
    if (isLast) {
      onComplete(currentStep.targetModule);
      return;
    }
    setDirection(1);
    setStepIndex((prev) => prev + 1);
  };

  const handlePrevious = () => {
    if (isFirst) return;
    setDirection(-1);
    setStepIndex((prev) => prev - 1);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="onboarding-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSkip();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-3xl bg-[#16191f] border border-industrial rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Top Progress Strip */}
            <div className="h-1 w-full bg-[#12151a]">
              <div
                className="h-full bg-amber-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-industrial flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-7 h-7 bg-amber-500 rounded-sm flex items-center justify-center font-bold text-black text-xs font-display shrink-0">
                  FI
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-mono text-amber-500 font-semibold tabular-nums block">
                    Quick Start Guide · Step {stepIndex + 1} of {totalSteps}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={onSkip}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-400 hover:text-slate-100 transition cursor-pointer whitespace-nowrap"
                >
                  Skip tour
                </button>
                <button
                  onClick={onSkip}
                  aria-label="Close onboarding guide"
                  className="p-1.5 text-slate-400 hover:text-white rounded-sm hover:bg-[#1c2026] transition cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clickable Stepper Progress Indicator */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#12151a] border-b border-industrial overflow-x-auto">
              <ol className="flex items-center justify-between gap-2 min-w-[440px]" aria-label="Onboarding steps">
                {ONBOARDING_STEPS.map((step, idx) => {
                  const isActive = idx === stepIndex;
                  const isCompleted = idx < stepIndex;
                  return (
                    <li key={step.id} className="flex items-center flex-1 last:flex-none">
                      <button
                        type="button"
                        onClick={() => goToStep(idx)}
                        className="flex items-center gap-2 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm px-1 py-0.5 whitespace-nowrap"
                        aria-current={isActive ? "step" : undefined}
                      >
                        <span
                          className={`w-6 h-6 rounded-sm text-[11px] font-mono font-bold flex items-center justify-center border transition shrink-0 ${
                            isActive
                              ? "bg-amber-500 text-black border-amber-500"
                              : isCompleted
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/40"
                              : "bg-[#1c2026] text-slate-400 border-industrial group-hover:border-slate-500 group-hover:text-slate-200"
                          }`}
                        >
                          {isCompleted ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                        </span>
                        <span
                          className={`text-xs font-medium transition ${
                            isActive
                              ? "text-white font-semibold"
                              : isCompleted
                              ? "text-slate-300"
                              : "text-slate-500 group-hover:text-slate-300"
                          }`}
                        >
                          {step.label}
                        </span>
                      </button>
                      {idx < totalSteps - 1 && (
                        <div
                          className={`flex-1 h-px mx-2 transition ${
                            idx < stepIndex ? "bg-amber-500/50" : "bg-slate-700/60"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Step Body */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -20 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch"
                >
                  {/* Visual Illustration Panel */}
                  <div className="md:col-span-4 bg-[#12151a] border border-industrial rounded-sm p-5 flex flex-col items-center justify-center text-center gap-4">
                    <div className="relative w-20 h-20 rounded-sm bg-[#1c2026] border border-amber-500/30 flex items-center justify-center text-amber-500">
                      <StepIcon icon={currentStep.icon} className="h-9 w-9" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-amber-500 tabular-nums">
                        {String(stepIndex + 1).padStart(2, "0")} / {String(totalSteps).padStart(2, "0")}
                      </div>
                      <div className="text-xs font-display font-semibold text-slate-200">
                        {currentStep.label}
                      </div>
                    </div>
                    <div className="w-full pt-3 border-t border-industrial grid grid-cols-5 gap-1" aria-hidden="true">
                      {ONBOARDING_STEPS.map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-1 rounded-sm ${
                            idx === stepIndex
                              ? "bg-amber-500"
                              : idx < stepIndex
                              ? "bg-emerald-500/60"
                              : "bg-slate-700/60"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Step Explanation & Highlights */}
                  <div className="md:col-span-8 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <h2
                        id="onboarding-title"
                        className="font-display text-lg sm:text-xl font-bold text-white leading-snug text-balance"
                      >
                        {currentStep.title}
                      </h2>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {currentStep.description}
                      </p>
                      <ul className="space-y-2 pt-1">
                        {currentStep.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200">
                            <span className="mt-0.5 w-4 h-4 rounded-sm bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#12151a] border border-industrial rounded-sm px-3.5 py-2.5 text-xs text-slate-400">
                      <span className="text-slate-200 font-semibold">Next action: </span>
                      {currentStep.nextActionHint}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Navigation Controls */}
            <div className="px-5 sm:px-6 py-4 bg-[#12151a] border-t border-industrial flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={isFirst}
                  className="px-3.5 py-2 rounded-sm border border-industrial text-xs font-medium text-slate-200 hover:bg-[#1c2026] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={onSkip}
                  className="px-2 py-2 text-xs text-slate-400 hover:text-slate-200 transition cursor-pointer whitespace-nowrap sm:hidden"
                >
                  Skip
                </button>
              </div>

              <div className="flex items-center justify-end gap-3">
                <span className="hidden sm:inline text-xs text-slate-500 font-mono tabular-nums">
                  {progressPercent}% complete
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full sm:w-auto px-5 py-2 rounded-sm bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <span>{isLast ? "Get Started" : currentStep.nextActionLabel}</span>
                  {isLast ? <Check className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
