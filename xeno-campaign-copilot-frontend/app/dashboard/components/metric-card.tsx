import { type LucideIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
}: MetricCardProps) {
  return (
    <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
      <CardHeader className="flex items-start justify-between gap-4 p-0">
        <div>
          <CardTitle className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
            {title}
          </CardTitle>
          <CardDescription className="mt-2 text-xs text-slate-500">
            {description}
          </CardDescription>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-3xl bg-slate-950/80 text-sky-400 shadow-sm shadow-sky-500/10">
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>

      <CardContent className="mt-6 px-0 pb-0">
        <p className="text-4xl font-semibold text-white">{value}</p>
      </CardContent>
    </Card>
  );
}
