import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, KeyRound, RotateCcw, ShieldCheck, X } from "lucide-react";
import { OnboardingState } from "../data/onboardingContent";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onboardingState: OnboardingState;
  onResetOnboarding: () => void;
  userRole: "ADMIN" | "ANALYST" | "VIEWER";
  onChangeRole: (role: "ADMIN" | "ANALYST" | "VIEWER") => void;
  apiKeyConfigured: boolean | null;
  onOpenInfoPage: () => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  onboardingState,
  onResetOnboarding,
  userRole,
  onChangeRole,
  apiKeyConfigured,
  onOpenInfoPage
}: SettingsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const statusLabel =
    onboardingState.status === "completed"
      ? "Completed"
      : onboardingState.status === "skipped"
      ? "Skipped"
      : "Not completed yet";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md bg-[#16191f] border border-industrial rounded-sm shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-industrial flex items-center justify-between">
              <h2 id="settings-modal-title" className="font-display text-sm font-bold text-white">
                Workspace Settings
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings"
                className="p-1.5 text-slate-400 hover:text-white rounded-sm hover:bg-[#1c2026] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-5 text-xs">
              {/* Onboarding Tour Preference */}
              <div className="space-y-2.5 pb-4 border-b border-industrial">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-slate-100">Onboarding Tour</div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Status: <span className="text-slate-200 font-medium">{statusLabel}</span>
                      {onboardingState.updatedAt && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-mono text-[10px]">
                            {new Date(onboardingState.updatedAt).toLocaleDateString()}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onResetOnboarding();
                    }}
                    className="px-3.5 py-2 rounded-sm bg-amber-500 hover:bg-amber-400 text-black font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset &amp; Replay Tour
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenInfoPage();
                    }}
                    className="px-3.5 py-2 rounded-sm border border-industrial bg-[#12151a] hover:bg-[#1c2026] text-slate-200 font-medium transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-amber-500" />
                    Open Guide &amp; FAQ
                  </button>
                </div>
              </div>

              {/* Workspace Role */}
              <div className="space-y-2.5 pb-4 border-b border-industrial">
                <div className="flex items-center gap-2 font-semibold text-slate-100">
                  <ShieldCheck className="h-4 w-4 text-amber-500" />
                  <span>Workspace Role (RBAC Preview)</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 bg-[#12151a] p-1 rounded-sm border border-industrial">
                  {(["ADMIN", "ANALYST", "VIEWER"] as const).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => onChangeRole(role)}
                      className={`py-1.5 px-2 rounded-sm font-mono text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
                        userRole === role
                          ? "bg-amber-500 text-black"
                          : "text-slate-400 hover:text-slate-100"
                      }`}
                    >
                      {role === "ADMIN" ? "Admin" : role === "ANALYST" ? "Analyst" : "Viewer"}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Engine Status */}
              <div className="flex items-start gap-2.5">
                <KeyRound className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-100">AI Analysis Engine</div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    {apiKeyConfigured
                      ? "Live Gemini API key detected on the server. 5-Whys reports and PLC audits use live generation."
                      : "Running in offline heuristic mode. Configure GEMINI_API_KEY in server secrets for live generation."}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
