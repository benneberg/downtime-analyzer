import { ManualFigureId } from "../data/onboardingContent";

interface ManualFigureProps {
  figure: ManualFigureId;
}

export default function ManualFigure({ figure }: ManualFigureProps) {
  return (
    <figure className="bg-[#12151a] border border-industrial rounded-sm overflow-hidden">
      <div className="p-4 sm:p-5 overflow-x-auto">
        {figure.id === "precursor-schematic" && (
          <div className="min-w-[460px] space-y-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>T-10m Window</span>
              <span>T-5m Window</span>
              <span>T-2m Window</span>
              <span className="text-rose-400 font-semibold">Production Stop</span>
            </div>
            <div className="relative h-14 flex items-center">
              <div className="w-full h-1 bg-[#1c2026] rounded-sm flex overflow-hidden">
                <div className="w-1/2 bg-slate-600/50 h-full" />
                <div className="w-3/10 bg-amber-500/40 h-full" />
                <div className="w-1/5 bg-rose-500/60 h-full" />
              </div>
              <div className="absolute left-[14%] -top-0.5 flex flex-col items-center">
                <span className="text-[10px] font-mono text-slate-300">INFO</span>
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-400 mt-2.5 border border-[#12151a]" />
              </div>
              <div className="absolute left-[46%] -top-0.5 flex flex-col items-center">
                <span className="text-[10px] font-mono text-amber-400">WARN</span>
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 mt-2.5 border border-[#12151a]" />
              </div>
              <div className="absolute left-[72%] -top-0.5 flex flex-col items-center">
                <span className="text-[10px] font-mono text-amber-300">BYPASS</span>
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 mt-2.5 border border-[#12151a]" />
              </div>
              <div className="absolute right-[2%] -top-1 flex flex-col items-end">
                <span className="text-[10px] font-mono text-rose-400 font-bold">E-STOP</span>
                <span className="w-3 h-3 rounded-sm bg-rose-500 mt-2 border border-[#12151a]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-industrial text-[11px] font-mono tabular-nums">
              <div className="text-slate-400">Early Chatter: <span className="text-slate-200">5–10 min prior</span></div>
              <div className="text-amber-400">Escalation: <span className="text-slate-200">2–5 min prior</span></div>
              <div className="text-rose-400 text-right">Imminent Fault: <span className="text-slate-200">&lt; 2 min prior</span></div>
            </div>
          </div>
        )}

        {figure.id === "timeline-schematic" && (
          <div className="min-w-[460px] space-y-2.5 text-[11px] font-mono tabular-nums">
            {[
              { source: "PLC", time: "02:08:12Z", detail: "PE_402_BACKUP — Continuous High", color: "text-amber-400", pos: "w-[28%]" },
              { source: "OP", time: "02:11:00Z", detail: "Marco S. — Temporary bypass toggled", color: "text-sky-400", pos: "w-[52%]" },
              { source: "STOP", time: "02:15:00Z", detail: "SAFETY_CURTAIN_B — Emergency stop", color: "text-rose-400", pos: "w-[76%]" },
              { source: "MAINT", time: "02:22:00Z", detail: "Elena R. — Cleared jam & cleaned sensor", color: "text-emerald-400", pos: "w-[96%]" }
            ].map((row) => (
              <div key={row.source} className="grid grid-cols-12 items-center gap-3">
                <span className={`col-span-2 font-bold ${row.color}`}>{row.source}</span>
                <span className="col-span-2 text-slate-400">{row.time}</span>
                <div className="col-span-8 space-y-1">
                  <div className="flex justify-between text-[11px] font-sans text-slate-300">
                    <span className="truncate">{row.detail}</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#1c2026] rounded-sm overflow-hidden">
                    <div className={`h-full bg-amber-500/70 ${row.pos}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {figure.id === "csv-pipeline" && (
          <div className="min-w-[460px] grid grid-cols-4 gap-3 items-stretch text-xs">
            {[
              { step: "01", title: "Raw File", desc: ".csv / .json up to 10MB dropped in Data Hub" },
              { step: "02", title: "Web Worker", desc: "Off-thread parsing keeps UI responsive at 60fps" },
              { step: "03", title: "Clean Rules", desc: "Header map, UTC offset, code substitution" },
              { step: "04", title: "Active State", desc: "Auto-routed to Alarms, Logs, Maint, or Stops" }
            ].map((item, idx) => (
              <div key={item.step} className="relative bg-[#16191f] border border-industrial rounded-sm p-3 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-amber-500 font-semibold">{item.step}</span>
                  <div className="font-display text-xs font-bold text-slate-100 mt-1">{item.title}</div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-amber-500 font-mono text-sm z-10"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {figure.id === "plc-audit-flow" && (
          <div className="min-w-[460px] grid grid-cols-3 gap-3 text-xs">
            <div className="bg-[#16191f] border border-industrial rounded-sm p-3 space-y-1.5">
              <div className="font-mono text-[10px] text-amber-500 font-semibold">Input</div>
              <div className="font-display font-bold text-slate-100">Structured Text / XML</div>
              <p className="text-[11px] text-slate-400">Siemens S7-1500, Beckhoff TwinCAT 3, Rockwell ControlLogix</p>
            </div>
            <div className="bg-[#16191f] border border-industrial rounded-sm p-3 space-y-1.5">
              <div className="font-mono text-[10px] text-amber-500 font-semibold">Audit Engine</div>
              <div className="font-display font-bold text-slate-100">Safety & Standards</div>
              <p className="text-[11px] text-slate-400">E-Stop interlocks, dead branches, Hungarian prefixes (b/n/f/g_)</p>
            </div>
            <div className="bg-[#16191f] border border-industrial rounded-sm p-3 space-y-1.5">
              <div className="font-mono text-[10px] text-emerald-400 font-semibold">Output</div>
              <div className="font-display font-bold text-slate-100">Findings & Refactor</div>
              <p className="text-[11px] text-slate-400">Line-level remediation snippets, score, and copyable ST code</p>
            </div>
          </div>
        )}

        {figure.id === "scada-bridge" && (
          <div className="min-w-[460px] grid grid-cols-3 gap-3 items-center text-xs">
            <div className="bg-[#16191f] border border-industrial rounded-sm p-3 space-y-1">
              <div className="font-mono text-[10px] text-amber-500">OPC UA (Simulated)</div>
              <div className="font-mono text-[11px] text-slate-200 truncate">opc.tcp://192.168.1.120:4840</div>
              <p className="text-[11px] text-slate-400">Motor current, vibration, photo-eye, temp</p>
            </div>
            <div className="bg-[#16191f] border border-industrial rounded-sm p-3 space-y-1">
              <div className="font-mono text-[10px] text-sky-400">MQTT Sparkplug B</div>
              <div className="font-mono text-[11px] text-slate-200 truncate">spBv1.0/PlantA/DDATA/...</div>
              <p className="text-[11px] text-slate-400">Live decoded telemetry stream metrics</p>
            </div>
            <div className="bg-[#16191f] border border-industrial rounded-sm p-3 space-y-1">
              <div className="font-mono text-[10px] text-emerald-400">Downstream Feed</div>
              <div className="font-display font-bold text-slate-100">Alarm Stream Injection</div>
              <p className="text-[11px] text-slate-400">Threshold breaches appear in Downtime Analyzer</p>
            </div>
          </div>
        )}
      </div>
      <figcaption className="px-4 py-2.5 border-t border-industrial text-[11px] text-slate-400 bg-[#16191f]/70">
        {figure.caption}
      </figcaption>
    </figure>
  );
}
