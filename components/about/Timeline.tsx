export interface TimelineEntry {
  start: string;
  end?: string;
  title: string;
  subtitle: string;
  summary?: string;
  points?: string[];
}

/** Dated rows separated by hairlines ("Where I’ve worked" in About.dc.html). */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="flex flex-col">
      {entries.map((e, i) => (
        <li key={`${e.title}-${i}`} className="flex flex-col gap-2 border-t border-border py-7 sm:flex-row sm:gap-8">
          <span className="shrink-0 pt-1 font-mono text-[13px] text-subtle sm:w-37.5">
            <time dateTime={e.start}>{e.start.slice(0, 4)}</time>
            {/* A role that started and ended in the same year shows one year, not "2019 — 2019". */}
            {e.end?.slice(0, 4) === e.start.slice(0, 4) ? null : (
              <>
                {" — "}
                {e.end ? <time dateTime={e.end}>{e.end.slice(0, 4)}</time> : "Present"}
              </>
            )}
          </span>
          <div className="flex flex-1 flex-col gap-2">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">{e.title}</h3>
            <span className="text-sm text-secondary">{e.subtitle}</span>
            {e.summary && <p className="mt-1 text-[15px] leading-relaxed text-muted">{e.summary}</p>}
            {e.points?.length ? (
              <ul className="mt-1 list-disc pl-5 text-[15px] leading-relaxed text-muted">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
