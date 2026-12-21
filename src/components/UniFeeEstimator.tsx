import {useMemo, useState} from 'react';
import {Check, Plus} from 'lucide-react';
import {PAKISTANI_UNIVERSITIES} from '../data/careerData';
import {
  calculateUniversityFeeEstimate,
  formatPKR,
  LivingMode,
  UNI_EXTRA_FEE_PROFILES,
} from '../data/uniFeeData';
import {UiStrings} from '../i18n/translations';
import {MilestoneItem} from '../types';

interface UniFeeEstimatorProps {
  ui: UiStrings;
  selectedUniId: string;
  onSelectUniId: (id: string) => void;
  onAddMilestone: (item: Omit<MilestoneItem, 'id' | 'completed'>) => void;
}

export function UniFeeEstimator({
  ui,
  selectedUniId,
  onSelectUniId,
  onAddMilestone,
}: UniFeeEstimatorProps) {
  const [programIndex, setProgramIndex] = useState<number>(0);
  const [livingMode, setLivingMode] = useState<LivingMode>('day_scholar');
  const [waiverPct, setWaiverPct] = useState<number>(0);
  const [annualInflationPct, setAnnualInflationPct] = useState<number>(6);
  const [addedAid, setAddedAid] = useState<Record<string, boolean>>({});

  const activeUni =
    PAKISTANI_UNIVERSITIES.find((u) => u.id === selectedUniId) ?? PAKISTANI_UNIVERSITIES[0];
  const safeProgIndex = programIndex < activeUni.programs.length ? programIndex : 0;
  const activeProgram = activeUni.programs[safeProgIndex] ?? activeUni.programs[0];
  const extraProfile = UNI_EXTRA_FEE_PROFILES[activeUni.id] ?? UNI_EXTRA_FEE_PROFILES.nust;

  const handleChangeUni = (nextId: string) => {
    onSelectUniId(nextId);
    setProgramIndex(0);
  };

  const estimate = useMemo(
    () =>
      calculateUniversityFeeEstimate({
        uniId: activeUni.id,
        programIndex: safeProgIndex,
        livingMode,
        waiverPct,
        annualInflationPct,
      }),
    [activeUni.id, safeProgIndex, livingMode, waiverPct, annualInflationPct],
  );

  // Cross-university benchmark (program 0, current livingMode + waiverPct)
  const benchmarks = useMemo(() => {
    return PAKISTANI_UNIVERSITIES.map((u) => {
      const res = calculateUniversityFeeEstimate({
        uniId: u.id,
        programIndex: 0,
        livingMode: 'tuition_only',
        waiverPct,
        annualInflationPct,
      });
      return {
        id: u.id,
        shortName: u.shortName,
        sector: u.sector,
        programName: u.programs[0]?.name ?? 'BS Program',
        totalPKR: res.grandTotalPKR,
      };
    }).sort((a, b) => a.totalPKR - b.totalPKR);
  }, [waiverPct, annualInflationPct]);

  const maxBenchmarkPKR = Math.max(...benchmarks.map((b) => b.totalPKR), 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Fee Estimator Controls */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <label
              htmlFor="fee-uni-select"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {ui.merit.fees.selectUni}
            </label>
            <select
              id="fee-uni-select"
              value={activeUni.id}
              onChange={(e) => handleChangeUni(e.target.value)}
              className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-600"
            >
              {PAKISTANI_UNIVERSITIES.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.shortName} — {u.name} ({u.sector})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="fee-program-select"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {ui.merit.fees.selectProgram}
            </label>
            <select
              id="fee-program-select"
              value={safeProgIndex}
              onChange={(e) => setProgramIndex(Number(e.target.value))}
              className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-600"
            >
              {activeUni.programs.map((p, idx) => (
                <option key={p.name} value={idx}>
                  {p.name} ({p.perSemesterPKR})
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-700 mb-1.5">
              {ui.merit.fees.livingMode}
            </p>
            <div className="space-y-1.5">
              {(
                [
                  {id: 'tuition_only', label: ui.merit.fees.tuitionOnly},
                  {
                    id: 'day_scholar',
                    label: `${ui.merit.fees.dayScholar} (~${formatPKR(extraProfile.transportMonthlyPKR)}/mo)`,
                  },
                  {
                    id: 'hostel',
                    label: `${ui.merit.fees.hostelMess} (~${formatPKR(extraProfile.hostelMonthlyPKR)}/mo)`,
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLivingMode(opt.id)}
                  className={`w-full text-start px-3 py-2 rounded-lg text-xs border transition-colors ${
                    livingMode === opt.id
                      ? 'bg-slate-900 text-white border-slate-900 font-medium'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scholarship Waiver Slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="fee-waiver-slider" className="font-semibold text-slate-700">
                {ui.merit.fees.waiverSlider}
              </label>
              <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                {waiverPct}%
              </span>
            </div>
            <input
              id="fee-waiver-slider"
              type="range"
              min={0}
              max={100}
              step={25}
              value={waiverPct}
              onChange={(e) => setWaiverPct(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Annual Fee Revision Slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="fee-inf-slider" className="font-semibold text-slate-700">
                {ui.merit.fees.inflationSlider}
              </label>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                +{annualInflationPct}% / yr
              </span>
            </div>
            <input
              id="fee-inf-slider"
              type="range"
              min={0}
              max={12}
              step={1}
              value={annualInflationPct}
              onChange={(e) => setAnnualInflationPct(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          {/* Financial Aid & Track */}
          <div className="pt-3 border-t border-slate-200 space-y-2">
            <p className="text-xs font-semibold text-slate-800">{ui.merit.fees.aidNoteLabel}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{extraProfile.aidSummary}</p>
            <button
              type="button"
              disabled={addedAid[activeUni.id]}
              onClick={() => {
                onAddMilestone({
                  title: `Apply for ${activeUni.shortName} Financial Aid / Honhaar Scholarship`,
                  dueLabel: 'Admission Portal Window',
                  category: 'Scholarship',
                  xpReward: 110,
                });
                setAddedAid((prev) => ({...prev, [activeUni.id]: true}));
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                addedAid[activeUni.id]
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {addedAid[activeUni.id] ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>{ui.merit.addedMilestones}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>{ui.merit.fees.trackAidBtn}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Right: KPIs & Yearly Breakdown Table */}
        <section className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="pb-4 border-b border-slate-200">
              <p className="text-xs text-slate-500">
                {activeUni.shortName} · {activeProgram.name} · {activeProgram.duration}
              </p>
              <h3 className="text-2xl md:text-3xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
                {formatPKR(estimate.grandTotalPKR)}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {ui.merit.fees.totalDegreeCost} · {ui.merit.fees.admissionIncluded} (
                {formatPKR(extraProfile.admissionOneTimePKR)})
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div>
                <p className="text-xs text-slate-500">{ui.merit.fees.firstSemChallan}</p>
                <p className="text-base font-mono font-semibold text-emerald-700 tabular-nums mt-1">
                  {formatPKR(estimate.firstSemesterChallanPKR)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{ui.merit.fees.netPerSem}</p>
                <p className="text-base font-mono font-semibold text-slate-900 tabular-nums mt-1">
                  {formatPKR(estimate.netPerSemesterTuitionPKR)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{ui.merit.fees.monthlyEquivalent}</p>
                <p className="text-base font-mono font-semibold text-slate-900 tabular-nums mt-1">
                  {formatPKR(estimate.monthlyBudgetEquivalentPKR)} / mo
                </p>
              </div>
            </div>
          </div>

          {/* Year-by-Year Schedule Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="text-base font-display font-semibold text-slate-900">
                {ui.merit.fees.breakdownTitle}
              </h3>
            </div>
            <table className="w-full text-start border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-5 font-semibold text-start">{ui.merit.fees.yearCol}</th>
                  <th className="py-3 px-5 font-semibold text-start">{ui.merit.fees.tuitionCol}</th>
                  <th className="py-3 px-5 font-semibold text-start">{ui.merit.fees.livingCol}</th>
                  <th className="py-3 px-5 font-semibold text-start">{ui.merit.fees.totalCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {estimate.yearlyRows.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50/70">
                    <td className="py-3 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      {ui.merit.fees.yearLabel} {row.year}
                    </td>
                    <td className="py-3 px-5 font-mono text-slate-800 tabular-nums">
                      {formatPKR(row.tuitionNetPKR)}
                    </td>
                    <td className="py-3 px-5 font-mono text-slate-600 tabular-nums">
                      {formatPKR(row.livingAndMiscPKR)}
                    </td>
                    <td className="py-3 px-5 font-mono font-semibold text-emerald-700 tabular-nums">
                      {formatPKR(row.annualTotalPKR)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cross-University Tuition Comparison Bars */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-display font-semibold text-slate-900">
              {ui.merit.fees.compareBenchmarkTitle}
            </h3>
            <div className="space-y-3">
              {benchmarks.map((b) => {
                const widthPct = Math.max(4, Math.round((b.totalPKR / maxBenchmarkPKR) * 100));
                const isSelected = b.id === activeUni.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleChangeUni(b.id)}
                    className="w-full text-start group"
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span
                        className={`${
                          isSelected ? 'font-semibold text-emerald-700' : 'text-slate-700 group-hover:text-slate-900'
                        }`}
                      >
                        {b.shortName} · <span className="text-slate-500">{b.sector}</span>
                      </span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {formatPKR(b.totalPKR)}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        style={{width: `${widthPct}%`}}
                        className={`h-full rounded-full transition-all ${
                          isSelected ? 'bg-emerald-700' : 'bg-slate-400 group-hover:bg-slate-600'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
