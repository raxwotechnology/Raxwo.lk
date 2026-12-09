import { ArrowRight, Check, CheckCircle2, LayoutGrid, List, Monitor, Smartphone, Tablet } from 'lucide-react';

const previewDevices = {
  pc: { label: 'PC', Icon: Monitor, width: 'max-w-[34rem]' },
  tablet: { label: 'Tablet', Icon: Tablet, width: 'max-w-[30rem]' },
  mobile: { label: 'Mobile', Icon: Smartphone, width: 'max-w-[19rem]' },
};

export default function ProductModulePreview({ productName, module, mode, lang }) {
  const isMobile = mode === 'mobile';
  const { label: deviceLabel, Icon: DeviceIcon, width } = previewDevices[mode] ?? previewDevices.pc;
  const isTouch = mode === 'tablet' || isMobile;
  const previewLabel = lang === 'si' ? 'උදාහරණ Preview' : 'Sample workflow';
  const actionLabel = lang === 'si' ? 'කරන දේ' : 'What you do';
  const resultLabel = lang === 'si' ? 'ප්‍රතිඵලය' : 'What you get';
  const [task, fields, action, result] = module.example ?? [];
  const rows = fields ?? module.bullets.map(({ label }) => [label]);

  return (
    <figure className={`mx-auto w-full ${width}`}>
      <div className={`overflow-hidden bg-neutral-950 shadow-lg shadow-slate-900/10 ${
        isTouch
          ? 'rounded-[1.75rem] border border-neutral-700 px-2.5 py-2.5 ring-1 ring-black/10 sm:rounded-[2rem] sm:px-3.5'
          : 'rounded-2xl border border-neutral-700 pt-3.5 sm:rounded-[1.6rem] sm:pt-5'
      }`}>
        <div aria-hidden="true" className={`mx-auto mb-2 h-1.5 rounded-full bg-slate-600 ring-1 ring-slate-800 ${isMobile ? 'w-8' : 'w-1.5'}`} />

        <div className={`overflow-hidden border border-slate-700 bg-[#141827] text-slate-100 ${
          isTouch ? 'rounded-[1.05rem]' : 'mx-2.5 mb-3 rounded-sm sm:mx-4 sm:mb-4'
        }`}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 bg-[#1b2235] px-3 py-2.5 sm:px-4">
            <span className="flex min-w-0 items-center gap-2 text-sm font-semibold">
              <span aria-hidden="true" className="shrink-0 text-base">{module.emoji}</span>
              <span className="min-w-0 wrap-anywhere">{productName}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-700 px-2 py-1 text-[11px] font-medium text-slate-100">
              <DeviceIcon aria-hidden="true" className="h-3.5 w-3.5" />
              {deviceLabel}
            </span>
          </div>

          <div className="flex">
            {!isTouch && (
              <div aria-hidden="true" className="hidden shrink-0 flex-col items-center gap-3 border-r border-slate-700 bg-[#1b2235] p-2.5 sm:flex">
                <LayoutGrid className="box-content h-4 w-4 rounded-md bg-sky-400/15 p-1.5 text-sky-300" />
                <List className="h-4 w-4 text-slate-400" />
              </div>
            )}

            <div className="min-w-0 flex-1 p-3 sm:p-4">
              <div className="mb-4">
                {task && <p className="mb-1 text-xs font-medium text-sky-200">{module.title}</p>}
                <p className="text-base leading-snug font-semibold text-slate-50 sm:text-lg">{task || module.title}</p>
              </div>
              <ul className={isTouch
                ? `grid gap-2 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`
                : 'divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white'
              }>
                {rows.map(([label, value]) => (
                  <li key={label} className={isTouch
                    ? 'flex min-w-0 flex-col items-start gap-2 rounded-lg border border-slate-600 bg-[#212a40] p-2.5 text-slate-50'
                    : 'flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-3 py-2.5 text-slate-800'
                  }>
                    <span className="min-w-0 wrap-anywhere text-xs font-medium leading-snug sm:text-sm">{label}</span>
                    {value ? (
                      <span className={`max-w-full wrap-anywhere text-sm font-semibold leading-snug ${
                        isTouch ? 'text-sky-200' : 'text-sky-900'
                      }`}>{value}</span>
                    ) : (
                      <Check aria-hidden="true" className={`h-4 w-4 shrink-0 ${isTouch ? 'text-sky-300' : 'text-sky-700'}`} />
                    )}
                  </li>
                ))}
              </ul>
              {action && result && (
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-start gap-2.5 rounded-lg bg-slate-800 px-3 py-2.5">
                    <ArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                    <div>
                      <p className="text-xs font-semibold text-sky-200">{actionLabel}</p>
                      <p className="mt-0.5 text-sm leading-snug text-slate-100">{action}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-lg bg-emerald-950 px-3 py-2.5">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <div>
                      <p className="text-xs font-semibold text-emerald-200">{resultLabel}</p>
                      <p className="mt-0.5 text-sm leading-snug text-emerald-50">{result}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {isTouch ? (
          <div aria-hidden="true" className="mx-auto mt-2 h-1 w-14 rounded-full bg-slate-500" />
        ) : (
          <div aria-hidden="true" className="h-6 border-t border-white/50 bg-linear-to-b from-[#e5e7eb] to-[#b9bdc3] sm:h-9" />
        )}
      </div>

      {!isTouch && (
        <div aria-hidden="true" className="relative mx-auto h-9 w-[34%] sm:h-12">
          <div className="absolute inset-x-[17%] inset-y-0 bg-linear-to-b from-[#a3a8af] to-[#d2d5d8] [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1.5 rounded-[50%] bg-[#bec2c7]" />
        </div>
      )}

      <figcaption className="mt-2 text-center text-xs font-medium text-slate-600">{previewLabel}</figcaption>
    </figure>
  );
}
