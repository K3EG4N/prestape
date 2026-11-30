import type { ReactNode } from "react";

export const InfoRow = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <div className="flex items-center justify-between gap-6 border-b border-stone-100 py-3 last:border-b-0">
    <span className="text-sm text-stone-500">{label}</span>
    <span className="min-w-0 truncate text-right text-sm font-medium text-stone-800">
      {children}
    </span>
  </div>
);
