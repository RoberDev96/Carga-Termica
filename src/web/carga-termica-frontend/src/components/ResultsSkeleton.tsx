const ResultsSkeleton = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm animate-pulse">
      <div className="mb-5 pb-3">
        <div className="h-6 w-1/3 rounded bg-slate-200" />
      </div>

      <section className="mb-6 rounded-lg bg-sky-50/30 p-4">
        <div className="h-5 w-1/4 rounded bg-slate-200" />
        <div className="mt-3 space-y-2">
          <div className="h-9 w-1/3 rounded bg-slate-200" />
          <div className="h-9 w-1/4 rounded bg-slate-200" />
          <div className="h-9 w-1/4 rounded bg-slate-200" />
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
        </div>
      </section>

      <div className="my-4 h-px bg-linear-to-r from-sky-400 to-orange-400" />

      <section className="mb-6 rounded-lg bg-orange-50/30 p-4">
        <div className="h-5 w-1/4 rounded bg-slate-200" />
        <div className="mt-3 space-y-2">
          <div className="h-9 w-1/3 rounded bg-slate-200" />
          <div className="h-9 w-1/4 rounded bg-slate-200" />
          <div className="h-9 w-1/4 rounded bg-slate-200" />
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
        </div>
      </section>

      <section className="rounded-lg bg-slate-50 p-4">
        <div className="h-4 w-1/3 rounded bg-slate-200 mb-3" />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-full rounded bg-slate-200" />
        </div>
      </section>
    </div>
  );
};

export default ResultsSkeleton;
