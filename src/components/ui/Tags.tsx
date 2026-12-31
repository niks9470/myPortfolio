export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[0.8125rem] text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
