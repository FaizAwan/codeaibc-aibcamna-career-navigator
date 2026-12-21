import {useMemo, useState} from 'react';
import {CheckCircle2, AlertTriangle, XCircle, Plus, Check, Search} from 'lucide-react';
import {PAKISTANI_UNIVERSITIES, SCHOLARSHIPS} from '../data/careerData';
import {UiStrings} from '../i18n/translations';
import {MilestoneItem, StudentProfileState} from '../types';
import {UniFeeEstimator} from './UniFeeEstimator';

export type MeritSubView = 'merit' | 'fees' | 'scholarships';

interface UniMeritPortalProps {
  ui: UiStrings;
  profile: StudentProfileState;
  subView?: MeritSubView;
  onChangeSubView?: (next: MeritSubView) => void;
  onUpdateProfile: (patch: Partial<StudentProfileState>, xpGain?: number) => void;
  onAddMilestone: (item: Omit<MilestoneItem, 'id' | 'completed'>) => void;
}

export function UniMeritPortal({
  ui,
  profile,
  subView: controlledSubView,
  onChangeSubView,
  onUpdateProfile,
  onAddMilestone,
}: UniMeritPortalProps) {
  const [internalSubView, setInternalSubView] = useState<MeritSubView>('merit');
  const subView = controlledSubView ?? internalSubView;
  const setSubView = (next: MeritSubView) => {
    if (onChangeSubView) {
      onChangeSubView(next);
    } else {
      setInternalSubView(next);
    }
  };
  const [selectedFeeUniId, setSelectedFeeUniId] = useState<string>(PAKISTANI_UNIVERSITIES[0].id);
  const [matricPct, setMatricPct] = useState<number>(profile.matricPct);
  const [interPct, setInterPct] = useState<number>(profile.interPct);
  const [testPct, setTestPct] = useState<number>(profile.entryTestPct);
  const [sectorFilter, setSectorFilter] = useState<'All' | 'Public' | 'Private'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [regionFilter, setRegionFilter] = useState<'All' | 'Pakistan' | 'International'>('All');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const filteredUnis = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PAKISTANI_UNIVERSITIES.filter((u) => {
      if (sectorFilter !== 'All' && u.sector !== sectorFilter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.shortName.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q) ||
        u.programs.some((p) => p.name.toLowerCase().includes(q))
      );
    });
  }, [sectorFilter, searchQuery]);

  const filteredScholarships = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCHOLARSHIPS.filter((s) => {
      if (regionFilter !== 'All' && s.region !== regionFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.provider.toLowerCase().includes(q) ||
        s.coverage.toLowerCase().includes(q)
      );
    });
  }, [regionFilter, searchQuery]);

  const handleSyncMarks = () => {
    onUpdateProfile({matricPct, interPct, entryTestPct: testPct}, 25);
  };

  const handleTrackScholarship = (id: string, title: string, deadline: string) => {
    onAddMilestone({
      title: `Prepare & Apply: ${title}`,
      dueLabel: deadline,
      category: 'Scholarship',
      xpReward: 100,
    });
    setAddedIds((prev) => ({...prev, [id]: true}));
  };

  return (
    <div className="space-y-8">
      {/* Header + Sub-View Segmented Control */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-mono text-emerald-700">{ui.merit.kicker}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-slate-900 mt-1">
            {ui.merit.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.merit.subtitle}</p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setSubView('merit')}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              subView === 'merit'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {ui.merit.tabMerit}
          </button>
          <button
            type="button"
            onClick={() => setSubView('fees')}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              subView === 'fees'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {ui.merit.tabFees}
          </button>
          <button
            type="button"
            onClick={() => setSubView('scholarships')}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              subView === 'scholarships'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {ui.merit.tabScholarships} ({SCHOLARSHIPS.length})
          </button>
        </div>
      </div>

      {/* Shared Marks Calibration Bar (hidden on Fee Estimator tab for focused budgeting) */}
      {subView !== 'fees' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="uni-matric" className="font-semibold text-slate-800">
                {ui.merit.matricLabel}
              </label>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {matricPct}%
              </span>
            </div>
            <input
              id="uni-matric"
              type="range"
              min={50}
              max={99}
              value={matricPct}
              onChange={(e) => setMatricPct(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="uni-inter" className="font-semibold text-slate-800">
                {ui.merit.interLabel}
              </label>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {interPct}%
              </span>
            </div>
            <input
              id="uni-inter"
              type="range"
              min={50}
              max={99}
              value={interPct}
              onChange={(e) => setInterPct(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="uni-test" className="font-semibold text-slate-800">
                {ui.merit.testLabel}
              </label>
              <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                {testPct}%
              </span>
            </div>
            <input
              id="uni-test"
              type="range"
              min={40}
              max={98}
              value={testPct}
              onChange={(e) => setTestPct(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            <button
              type="button"
              onClick={handleSyncMarks}
              className="px-4 py-2.5 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {ui.merit.syncProfile}
            </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter & Search Toolbar (only for Merit & Scholarships) */}
      {subView !== 'fees' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={subView === 'merit' ? ui.merit.searchUni : ui.merit.searchScholarship}
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
          />
        </div>

        {subView === 'merit' ? (
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {(['All', 'Public', 'Private'] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectorFilter(sec)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  sectorFilter === sec
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {(['All', 'Pakistan', 'International'] as const).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  regionFilter === reg
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        )}
        </div>
      )}

      {/* View Content */}
      {subView === 'fees' ? (
        <UniFeeEstimator
          ui={ui}
          selectedUniId={selectedFeeUniId}
          onSelectUniId={setSelectedFeeUniId}
          onAddMilestone={onAddMilestone}
        />
      ) : subView === 'merit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredUnis.length === 0 ? (
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-sm font-semibold text-slate-900">No universities matched your search.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSectorFilter('All');
                }}
                className="mt-3 px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredUnis.map((uni) => {
              const aggregate =
                matricPct * uni.weights.matric +
                interPct * uni.weights.inter +
                testPct * uni.weights.test;
              const estTestMarks = Math.round((testPct / 100) * uni.entryTestMax);

              return (
                <div key={uni.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">{uni.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span>{uni.city}</span>
                      </div>
                      <h3 className="text-lg font-display font-semibold text-slate-900 mt-1">
                        {uni.shortName} — {uni.name}
                      </h3>
                      <p className="text-xs font-mono text-slate-500 mt-0.5">{uni.formulaLabel}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-[11px] text-slate-500">{ui.merit.yourAggregate}</p>
                      <p className="text-2xl font-mono font-semibold text-emerald-700 tabular-nums">
                        {aggregate.toFixed(1)}%
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                        {estTestMarks}/{uni.entryTestMax} {uni.entryTestName.split(' ')[0]}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 divide-y divide-slate-100">
                    {uni.programs.map((prog) => {
                      const diff = aggregate - prog.cutoff;
                      const isSafe = diff >= 1.5;
                      const isTarget = diff >= -2.0 && diff < 1.5;

                      return (
                        <div
                          key={prog.name}
                          className="py-2.5 flex items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <p className="font-medium text-slate-900">{prog.name}</p>
                            <p className="text-slate-500 font-mono tabular-nums">
                              {ui.merit.lastCutoff}: {prog.cutoff.toFixed(1)}% · {prog.perSemesterPKR}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 font-medium shrink-0">
                            {isSafe ? (
                              <span className="text-emerald-700 flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{ui.merit.likelySafe}</span>
                              </span>
                            ) : isTarget ? (
                              <span className="text-amber-700 flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                <span>{ui.merit.targetMatch}</span>
                              </span>
                            ) : (
                              <span className="text-rose-700 flex items-center gap-1">
                                <XCircle className="w-3.5 h-3.5" />
                                <span>
                                  {ui.merit.reach} ({diff.toFixed(1)}%)
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-slate-600">{uni.scholarshipNote}</span>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFeeUniId(uni.id);
                          setSubView('fees');
                        }}
                        className="text-slate-700 hover:text-slate-900 font-medium underline-offset-2 hover:underline whitespace-nowrap"
                      >
                        {ui.merit.estimateFeeBtn}
                      </button>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onAddMilestone({
                            title: `Register & Prepare for ${uni.shortName} (${uni.entryTestName})`,
                            dueLabel: 'Admission Cycle',
                            category: 'Entry Test',
                            xpReward: 120,
                          })
                        }
                        className="text-emerald-700 hover:text-emerald-800 font-medium whitespace-nowrap flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{ui.merit.trackEntryTest}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredScholarships.map((sch) => {
            const meetsAcademic = interPct >= sch.minPercentage || matricPct >= sch.minPercentage;
            const added = addedIds[sch.id];
            return (
              <div key={sch.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {sch.region} · {sch.level}
                    </span>
                    <span className="font-mono text-slate-600">{sch.deadlineWindow}</span>
                  </div>
                  <h3 className="text-lg font-display font-semibold text-slate-900">{sch.title}</h3>
                  <p className="text-xs font-medium text-emerald-700">{sch.coverage}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{sch.eligibilitySummary}</p>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    {meetsAcademic ? (
                      <span className="text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {ui.merit.marksEligible} ({sch.minPercentage}%+)
                        </span>
                      </span>
                    ) : (
                      <span className="text-amber-700 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>
                          {ui.merit.needsScore} ({sch.minPercentage}%+)
                        </span>
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={added}
                    onClick={() => handleTrackScholarship(sch.id, sch.title, sch.deadlineWindow)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      added
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {added ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{added ? ui.merit.addedMilestones : ui.merit.trackDeadline}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
