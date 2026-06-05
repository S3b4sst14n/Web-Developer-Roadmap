import { Icon } from "@/components/ui/Icon";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { BadgeTone } from "@/components/ui/Badge";

const toneMap: Record<BadgeTone, string> = {
  brand: "text-brand-300 bg-brand-500/10",
  cyan: "text-accent-cyan bg-accent-cyan/10",
  violet: "text-accent-violet bg-accent-violet/10",
  emerald: "text-accent-emerald bg-accent-emerald/10",
  amber: "text-accent-amber bg-accent-amber/10",
  rose: "text-accent-rose bg-accent-rose/10",
  slate: "text-slate-300 bg-white/5",
};

interface StatTileProps {
  icon: string;
  label: string;
  value: React.ReactNode;
  sub?: string;
  tone?: BadgeTone;
}

export function StatTile({ icon, label, value, sub, tone = "brand" }: StatTileProps) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", toneMap[tone])}>
          <Icon name={icon} className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="text-xs text-slate-400">{label}</div>
          <div className="truncate text-xl font-bold text-white">{value}</div>
        </div>
      </div>
      {sub && <div className="mt-2 text-xs text-slate-500">{sub}</div>}
    </Card>
  );
}
