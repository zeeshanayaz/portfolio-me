/** "Available" pill with the green status dot, the only colour in the design. */
export function StatusBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-primary-hover">
      <span aria-hidden="true" className="size-[7px] rounded-full bg-status" />
      {children}
    </span>
  );
}
