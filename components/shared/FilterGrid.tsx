"use client";

import { Suspense, useDeferredValue, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterItem {
  id: string;
  categories: string[];
  /** Lower-cased text the search box matches against. */
  text: string;
  /** Sortable date string (YYYY or YYYY-MM-DD). */
  date: string;
  /** Server-rendered card. */
  node: React.ReactNode;
}

export interface FilterOption {
  id: string;
  label: string;
}

interface FilterGridProps {
  items: FilterItem[];
  /** Filter chips. The first is treated as "all" and matches every item. */
  filters: FilterOption[];
  ariaLabel: string;
  /** Read and write the active filter in this URL search param (e.g. "category"). */
  param?: string;
  search?: { label: string; placeholder: string };
  sortable?: boolean;
  showCounts?: boolean;
  /** Page header, rendered with the "Showing x of y" status on its right. */
  header?: React.ReactNode;
  gridClassName?: string;
  emptyTitle?: string;
}

/**
 * Filter chips (plus optional search and sort) over a grid of server-rendered cards.
 * Filtering happens in the browser without a reload. With `param`, the active
 * filter is kept in the URL so links such as /projects?category=mobile work.
 */
export function FilterGrid(props: FilterGridProps) {
  if (!props.param) return <Grid {...props} initial={props.filters[0].id} />;
  // The prerendered HTML shows the "all" state; the URL value applies on hydration.
  return (
    <Suspense fallback={<Grid {...props} initial={props.filters[0].id} />}>
      <GridFromUrl {...props} param={props.param} />
    </Suspense>
  );
}

function GridFromUrl(props: FilterGridProps & { param: string }) {
  const value = useSearchParams().get(props.param);
  const initial = props.filters.some((f) => f.id === value) ? value! : props.filters[0].id;
  return <Grid key={initial} {...props} initial={initial} />;
}

function Grid({
  items,
  filters,
  ariaLabel,
  param,
  search,
  sortable,
  showCounts,
  header,
  gridClassName,
  emptyTitle = "Nothing here yet.",
  initial,
}: FilterGridProps & { initial: string }) {
  const allId = filters[0].id;
  const [active, setActive] = useState(initial);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"default" | "newest">("default");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());
  const searchId = useId();
  const sortId = useId();

  const pick = (id: string) => {
    setActive(id);
    if (param) {
      const url = new URL(window.location.href);
      if (id === allId) url.searchParams.delete(param);
      else url.searchParams.set(param, id);
      window.history.replaceState(null, "", url);
    }
  };

  const reset = () => {
    pick(allId);
    setQuery("");
  };

  let visible = items.filter(
    (item) =>
      (active === allId || item.categories.includes(active)) &&
      (!deferredQuery || item.text.includes(deferredQuery)),
  );
  if (sort === "newest") visible = [...visible].sort((a, b) => b.date.localeCompare(a.date));

  const status = (
    <p role="status" className="font-mono text-[13px] text-subtle">
      Showing {visible.length} of {items.length}
    </p>
  );

  return (
    <>
      {header && (
        <div className="flex flex-wrap items-end justify-between gap-8">
          {header}
          {status}
        </div>
      )}
      <div className="flex flex-col gap-4 border-b border-border pb-7 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label={ariaLabel} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {filters.map((f) => {
            const on = f.id === active;
            const count = f.id === allId ? items.length : items.filter((i) => i.categories.includes(f.id)).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => pick(f.id)}
                className={cn(
                  "inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4.5 text-sm font-medium transition-colors duration-200",
                  on
                    ? "border-foreground bg-foreground text-background"
                    : "border-border-strong bg-background text-primary-hover hover:border-foreground",
                )}
              >
                {f.label}
                {showCounts && (
                  <span className={cn("font-mono text-xs", on ? "text-neutral-400 dark:text-neutral-500" : "text-subtle")}>{count}</span>
                )}
              </button>
            );
          })}
        </div>

        {(search || sortable) && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {search && (
              <div className="relative">
                <label htmlFor={searchId} className="sr-only">
                  {search.label}
                </label>
                <Search size={16} strokeWidth={1.8} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-subtle" />
                <input
                  id={searchId}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={search.placeholder}
                  className="h-11 w-full rounded-full border border-border-strong bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-subtle hover:border-foreground focus-visible:border-foreground sm:w-60 [&::-webkit-search-cancel-button]:hidden"
                />
              </div>
            )}
            {sortable && (
              <div className="flex items-center gap-2">
                <label htmlFor={sortId} className="text-sm text-muted">
                  Sort
                </label>
                <select
                  id={sortId}
                  value={sort}
                  onChange={(e) => setSort(e.target.value as "default" | "newest")}
                  className="h-11 cursor-pointer rounded-full border border-border-strong bg-background px-4 text-sm text-foreground hover:border-foreground"
                >
                  <option value="default">Featured</option>
                  <option value="newest">Newest first</option>
                </select>
              </div>
            )}
          </div>
        )}
      </div>

      {!header && <div className="sr-only">{status}</div>}

      {visible.length > 0 ? (
        <ul className={cn("grid gap-6", gridClassName)}>
          {visible.map((item) => (
            <li key={item.id} className="motion-safe:animate-enter">
              {item.node}
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-card border border-dashed border-border-strong p-10">
          <p className="text-xl font-semibold tracking-[-0.02em]">{emptyTitle}</p>
          <p className="text-[15px] text-muted">
            {deferredQuery ? <>No results for &quot;{query.trim()}&quot;. Try another word or clear the filters.</> : "Try another filter."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-button border border-foreground px-4.5 text-sm font-medium hover:bg-surface"
          >
            <X size={16} strokeWidth={1.8} aria-hidden="true" />
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
