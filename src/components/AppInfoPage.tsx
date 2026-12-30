import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  HelpCircle,
  Info,
  RotateCcw,
  Search,
  X
} from "lucide-react";
import {
  AppModule,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FaqCategory,
  MANUAL_SECTIONS,
  OVERVIEW_CONTENT,
  OnboardingState
} from "../data/onboardingContent";
import ManualFigure from "./ManualFigure";

type InfoTab = "overview" | "manual" | "faq";

interface AppInfoPageProps {
  onNavigateModule: (module: AppModule) => void;
  onReplayOnboarding: () => void;
  onboardingState: OnboardingState;
}

export default function AppInfoPage({
  onNavigateModule,
  onReplayOnboarding,
  onboardingState
}: AppInfoPageProps) {
  const [activeTab, setActiveTab] = useState<InfoTab>("overview");

  // Manual state
  const [manualQuery, setManualQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // FAQ state
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<"All" | FaqCategory>("All");
  const [faqQuery, setFaqQuery] = useState("");
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(["faq-replay-tour"]);

  const filteredManualSections = useMemo(() => {
    const q = manualQuery.trim().toLowerCase();
    if (!q) return MANUAL_SECTIONS;
    return MANUAL_SECTIONS.filter((sec) => {
      const hay = [
        sec.title,
        sec.summary,
        sec.category,
        ...(sec.steps ?? []),
        ...(sec.tips ?? []),
        sec.codeExample?.content ?? ""
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [manualQuery]);

  const filteredFaqItems = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = selectedFaqCategory === "All" || item.category === selectedFaqCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [selectedFaqCategory, faqQuery]);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allVisibleFaqsOpen =
    filteredFaqItems.length > 0 &&
    filteredFaqItems.every((item) => openFaqIds.includes(item.id));

  const handleToggleAllFaqs = () => {
    if (allVisibleFaqsOpen) {
      setOpenFaqIds((prev) =>
        prev.filter((id) => !filteredFaqItems.some((item) => item.id === id))
      );
    } else {
      setOpenFaqIds((prev) => {
        const next = new Set(prev);
        filteredFaqItems.forEach((item) => next.add(item.id));
        return Array.from(next);
      });
    }
  };

  const handleCopyCode = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(`manual-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const onboardingStatusText =
    onboardingState.status === "completed"
      ? "Tour completed"
      : onboardingState.status === "skipped"
      ? "Tour skipped"
      : "Tour not completed";

  return (
    <div className="bg-[#16191f] rounded-sm border border-industrial shadow-sm overflow-hidden">
      {/* Page Header & Tabs */}
      <div className="p-5 sm:p-6 border-b border-industrial space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight text-balance">
              About &amp; User Guide
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Learn how Factory Insight AI unifies machine telemetry, shift notes, PLC code review, and SCADA simulations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs text-slate-500 font-mono">
              {onboardingStatusText}
            </span>
            <button
              type="button"
              onClick={onReplayOnboarding}
              className="px-3.5 py-2 rounded-sm bg-[#12151a] hover:bg-[#1c2026] border border-industrial text-xs font-semibold text-amber-400 hover:text-amber-300 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Onboarding Tour
            </button>
          </div>
        </div>

        {/* Primary 3-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Application information sections"
          className="inline-flex flex-wrap items-center gap-1 bg-[#12151a] p-1 rounded-sm border border-industrial"
        >
          {[
            { id: "overview" as const, label: "Overview", icon: Info },
            { id: "manual" as const, label: "Detailed Manual", icon: BookOpen },
            { id: "faq" as const, label: "FAQ", icon: HelpCircle }
          ].map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(id)}
                className={`px-4 py-2 rounded-sm text-xs font-mono font-medium transition cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? "bg-amber-500 text-black font-bold"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              {/* What it is & Problem Solved */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-display text-lg font-bold text-white text-balance">
                    {OVERVIEW_CONTENT.headline}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-prose">
                    {OVERVIEW_CONTENT.intro}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigateModule("downtime")}
                      className="px-4 py-2 rounded-sm bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                    >
                      Open Downtime Analyzer
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("manual")}
                      className="px-4 py-2 rounded-sm border border-industrial bg-[#12151a] hover:bg-[#1c2026] text-slate-200 text-xs font-medium transition cursor-pointer whitespace-nowrap"
                    >
                      Read Detailed Manual
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#12151a] border border-industrial rounded-sm p-5 space-y-3">
                  <h4 className="font-display text-sm font-bold text-amber-500">
                    The Problem It Solves
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                    {OVERVIEW_CONTENT.problemSolved.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-amber-500 font-bold shrink-0 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Target Users */}
              <div className="space-y-3 pt-6 border-t border-industrial">
                <h4 className="font-display text-sm font-bold text-white">
                  Who It Is Built For
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {OVERVIEW_CONTENT.targetUsers.map((user) => (
                    <div
                      key={user.role}
                      className="bg-[#12151a] border border-industrial rounded-sm p-4 space-y-2"
                    >
                      <div className="text-xs font-mono text-amber-500">
                        {user.focus}
                      </div>
                      <div className="font-display text-sm font-bold text-slate-100">
                        {user.role}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {user.outcome}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* How Users Interact */}
              <div className="space-y-3 pt-6 border-t border-industrial">
                <h4 className="font-display text-sm font-bold text-white">
                  How You Interact With It
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {OVERVIEW_CONTENT.howItWorks.map((item) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => onNavigateModule(item.module)}
                      className="text-left bg-[#12151a] hover:bg-[#1c2026] border border-industrial hover:border-amber-500/40 rounded-sm p-4 transition cursor-pointer flex flex-col justify-between gap-3 group"
                    >
                      <div className="space-y-1.5">
                        <span className="font-mono text-xs text-amber-500 font-bold tabular-nums">
                          Step {item.step}
                        </span>
                        <div className="font-display text-sm font-bold text-slate-100 group-hover:text-white">
                          {item.title}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-amber-500/90 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Jump to module <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Why It Is Valuable */}
              <div className="space-y-3 pt-6 border-t border-industrial">
                <h4 className="font-display text-sm font-bold text-white">
                  Why Teams Find It Valuable
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                  {OVERVIEW_CONTENT.valuePoints.map((val, idx) => (
                    <div key={val.title} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-amber-500 font-bold mt-0.5 tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-slate-100">
                          {val.title}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {val.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: DETAILED MANUAL */}
          {activeTab === "manual" && (
            <motion.div
              key="manual"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              {/* Left Contents Navigation */}
              <aside className="lg:col-span-3 space-y-4 lg:sticky lg:top-24">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={manualQuery}
                    onChange={(e) => setManualQuery(e.target.value)}
                    placeholder="Filter manual topics..."
                    aria-label="Filter manual topics"
                    className="w-full bg-[#12151a] border border-industrial rounded-sm pl-9 pr-8 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  {manualQuery && (
                    <button
                      type="button"
                      onClick={() => setManualQuery("")}
                      aria-label="Clear manual search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <nav aria-label="Manual table of contents" className="bg-[#12151a] border border-industrial rounded-sm p-3 space-y-1">
                  <div className="px-2 py-1 text-[11px] font-mono text-slate-500">
                    Sections ({filteredManualSections.length})
                  </div>
                  {filteredManualSections.length === 0 ? (
                    <div className="px-2 py-2 text-xs text-slate-500">
                      No matching sections
                    </div>
                  ) : (
                    filteredManualSections.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => jumpToSection(sec.id)}
                        className="w-full text-left px-2 py-1.5 rounded-sm text-xs text-slate-300 hover:text-white hover:bg-[#1c2026] transition cursor-pointer flex items-baseline gap-2"
                      >
                        <span className="font-mono text-[10px] text-amber-500 tabular-nums shrink-0">
                          {sec.number}
                        </span>
                        <span className="truncate">{sec.title}</span>
                      </button>
                    ))
                  )}
                </nav>
              </aside>

              {/* Right Manual Body */}
              <div className="lg:col-span-9 space-y-8">
                {filteredManualSections.length === 0 ? (
                  <div className="bg-[#12151a] border border-industrial rounded-sm p-8 text-center space-y-3">
                    <p className="text-sm text-slate-300">
                      No manual sections matched &ldquo;{manualQuery}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => setManualQuery("")}
                      className="px-3.5 py-2 rounded-sm bg-[#1c2026] hover:bg-slate-700 border border-industrial text-xs text-slate-200 cursor-pointer"
                    >
                      Clear Filter
                    </button>
                  </div>
                ) : (
                  filteredManualSections.map((sec, index) => (
                    <article
                      key={sec.id}
                      id={`manual-${sec.id}`}
                      className={`scroll-mt-24 space-y-4 ${
                        index > 0 ? "pt-8 border-t border-industrial" : ""
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="text-xs font-mono text-slate-500">
                            <span className="text-amber-500 font-semibold tabular-nums">
                              {sec.number}
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span>{sec.category}</span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-white">
                            {sec.title}
                          </h3>
                        </div>

                        {sec.relatedModule && (
                          <button
                            type="button"
                            onClick={() => onNavigateModule(sec.relatedModule!.module)}
                            className="px-3 py-1.5 rounded-sm border border-industrial bg-[#12151a] hover:bg-[#1c2026] text-xs font-mono text-amber-400 hover:text-amber-300 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start"
                          >
                            {sec.relatedModule.label}
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed max-w-prose">
                        {sec.summary}
                      </p>

                      {sec.steps && sec.steps.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-mono text-slate-400 font-semibold">
                            Step-by-step workflow
                          </h4>
                          <ol className="space-y-2">
                            {sec.steps.map((step, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3 text-xs sm:text-[13px] text-slate-300 leading-relaxed"
                              >
                                <span className="w-5 h-5 rounded-sm bg-[#12151a] border border-industrial text-amber-500 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                                  {i + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {sec.figure && <ManualFigure figure={sec.figure} />}

                      {sec.codeExample && (
                        <div className="bg-[#0b0d10] border border-industrial rounded-sm overflow-hidden">
                          <div className="px-3.5 py-2 border-b border-industrial flex items-center justify-between gap-2 bg-[#12151a]">
                            <span className="text-[11px] font-mono text-slate-400">
                              {sec.codeExample.label}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyCode(sec.id, sec.codeExample!.content)}
                              className="px-2 py-1 rounded-sm text-[11px] font-mono text-slate-300 hover:text-white hover:bg-[#1c2026] transition cursor-pointer flex items-center gap-1 whitespace-nowrap"
                            >
                              {copiedId === sec.id ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  Copy
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-3.5 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                            <code>{sec.codeExample.content}</code>
                          </pre>
                        </div>
                      )}

                      {sec.tips && sec.tips.length > 0 && (
                        <div className="bg-[#12151a] border border-industrial rounded-sm p-4 space-y-1.5">
                          <div className="text-xs font-semibold text-amber-500">
                            Tips &amp; Notes
                          </div>
                          <ul className="space-y-1 text-xs text-slate-300 leading-relaxed list-disc list-inside">
                            {sec.tips.map((tip, i) => (
                              <li key={i}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </article>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 3: FAQ ACCORDION */}
          {activeTab === "faq" && (
            <motion.div
              key="faq"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              {/* Search & Category Filter Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={faqQuery}
                    onChange={(e) => setFaqQuery(e.target.value)}
                    placeholder="Search questions or troubleshooting topics..."
                    aria-label="Search FAQ"
                    className="w-full bg-[#12151a] border border-industrial rounded-sm pl-9 pr-8 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  {faqQuery && (
                    <button
                      type="button"
                      onClick={() => setFaqQuery("")}
                      aria-label="Clear FAQ search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {filteredFaqItems.length} questions
                  </span>
                  <button
                    type="button"
                    onClick={handleToggleAllFaqs}
                    disabled={filteredFaqItems.length === 0}
                    className="px-3 py-1.5 rounded-sm border border-industrial bg-[#12151a] hover:bg-[#1c2026] disabled:opacity-40 text-xs font-medium text-slate-200 transition cursor-pointer whitespace-nowrap"
                  >
                    {allVisibleFaqsOpen ? "Collapse All" : "Expand All"}
                  </button>
                </div>
              </div>

              {/* Category Filter Controls */}
              <div className="flex flex-wrap gap-1.5">
                {(["All", ...FAQ_CATEGORIES] as const).map((cat) => {
                  const isActive = selectedFaqCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedFaqCategory(cat)}
                      className={`px-3 py-1.5 rounded-sm text-xs font-medium transition cursor-pointer border whitespace-nowrap ${
                        isActive
                          ? "bg-amber-500 text-black border-amber-500 font-bold"
                          : "bg-[#12151a] text-slate-400 border-industrial hover:text-slate-100 hover:border-slate-600"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Accordion List */}
              {filteredFaqItems.length === 0 ? (
                <div className="bg-[#12151a] border border-industrial rounded-sm p-8 text-center space-y-3">
                  <p className="text-sm text-slate-300">
                    No FAQ entries matched your current search or category filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFaqQuery("");
                      setSelectedFaqCategory("All");
                    }}
                    className="px-3.5 py-2 rounded-sm bg-[#1c2026] hover:bg-slate-700 border border-industrial text-xs text-slate-200 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-industrial border border-industrial rounded-sm bg-[#12151a]">
                  {filteredFaqItems.map((item) => {
                    const isOpen = openFaqIds.includes(item.id);
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          id={`faq-btn-${item.id}`}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${item.id}`}
                          onClick={() => toggleFaq(item.id)}
                          className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#1c2026]/60 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500"
                        >
                          <div className="space-y-1 min-w-0">
                            <span className="text-[11px] font-mono text-amber-500/90 block">
                              {item.category}
                            </span>
                            <span className="text-sm font-semibold text-slate-100 block">
                              {item.question}
                            </span>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-amber-500" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`faq-panel-${item.id}`}
                              role="region"
                              aria-labelledby={`faq-btn-${item.id}`}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-[13px] text-slate-300 leading-relaxed max-w-prose">
                                {item.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
