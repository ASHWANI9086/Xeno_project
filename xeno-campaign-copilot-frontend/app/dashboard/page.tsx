"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MetricCard } from "./components/metric-card";
import { getDashboardData, type DashboardData } from "../../services/analytics";

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboard = async () => {
    setRefreshing(true);
    setError(null);

    try {
      const response = await getDashboardData();
      setData(response.data);
    } catch (err: any) {
      console.error(err);
      setError(
        err?.response?.data?.detail || err?.message ||
          "Unable to load dashboard metrics."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void fetchDashboard();
  }, []);

  const overview = useMemo(() => {
    if (!data) return null;

    const openRate = data.total_communications
      ? Math.round((data.opened / data.total_communications) * 100)
      : 0;
    const clickRate = data.total_communications
      ? Math.round((data.clicked / data.total_communications) * 100)
      : 0;
    const custPerCampaign = data.total_campaigns
      ? Math.round(data.total_customers / data.total_campaigns)
      : 0;
    const commPerCampaign = data.total_campaigns
      ? Math.round(data.total_communications / data.total_campaigns)
      : 0;

    return {
      openRate,
      clickRate,
      custPerCampaign,
      commPerCampaign,
    };
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
        <div className="mx-auto max-w-7xl space-y-5">
          <div className="animate-pulse rounded-3xl bg-slate-900 p-8 shadow-xl shadow-slate-950/20">
            <div className="h-10 w-72 rounded-xl bg-slate-800" />
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-32 rounded-3xl bg-slate-900"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
        <div className="mx-auto max-w-4xl rounded-3xl border border-red-500/30 bg-slate-900 p-8 shadow-xl shadow-red-500/10">
          <h1 className="text-3xl font-semibold text-red-200">Dashboard error</h1>
          <p className="mt-4 text-slate-300">{error}</p>
          <Button className="mt-6" onClick={fetchDashboard}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-700/50 bg-slate-900 p-8 shadow-xl shadow-slate-950/20">
          <h1 className="text-3xl font-semibold text-white">Loading dashboard...</h1>
          <p className="mt-4 text-slate-400">
            Connecting to analytics and fetching campaign metrics.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">
              Campaign analytics
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white">
              Xeno Campaign Copilot Dashboard
            </h1>
            <p className="max-w-2xl text-slate-400">
              A production-ready dashboard experience with campaign, order,
              customer and engagement metrics powered by your backend.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={fetchDashboard} disabled={refreshing}>
              {refreshing ? "Refreshing..." : "Refresh metrics"}
            </Button>
            <Button asChild>
              <Link href="/customers">Customers</Link>
            </Button>
            <Button asChild>
              <Link href="/campaigns">Campaigns</Link>
            </Button>
            <Button asChild>
              <Link href="/ai-copilot">AI Copilot</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="Total customers"
            value={data.total_customers.toLocaleString()}
            description="Active profiles in CRM"
            icon={Users}
          />
          <MetricCard
            title="Total orders"
            value={data.total_orders.toLocaleString()}
            description="Orders processed by the platform"
            icon={Sparkles}
          />
          <MetricCard
            title="Communications"
            value={data.total_communications.toLocaleString()}
            description="Emails and messages sent"
            icon={Mail}
          />
          <MetricCard
            title="Campaigns live"
            value={data.total_campaigns.toLocaleString()}
            description="Campaigns tracked in analytics"
            icon={BarChart3}
          />
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
          <Card className="overflow-hidden border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
            <CardHeader className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <CardTitle className="text-2xl text-white">
                  Engagement performance
                </CardTitle>
                <CardDescription className="max-w-2xl text-slate-400">
                  Snapshot of open and click performance across active
                  communications.
                </CardDescription>
              </div>
              <Badge variant="secondary">Live metrics</Badge>
            </CardHeader>
            <CardContent className="grid gap-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                    Opens per campaign
                  </p>
                  <p className="mt-4 text-4xl font-semibold text-white">
                    {overview?.openRate}%
                  </p>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400"
                      style={{ width: `${overview?.openRate ?? 0}%` }}
                    />
                  </div>
                </div>

                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                    Click-through rate
                  </p>
                  <p className="mt-4 text-4xl font-semibold text-white">
                    {overview?.clickRate}%
                  </p>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400"
                      style={{ width: `${overview?.clickRate ?? 0}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                    Customers per campaign
                  </p>
                  <p className="mt-4 text-3xl font-semibold text-white">
                    {overview?.custPerCampaign.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                    Communications per campaign
                  </p>
                  <p className="mt-4 text-3xl font-semibold text-white">
                    {overview?.commPerCampaign.toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
            <CardHeader className="space-y-3 p-6">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-sky-400" />
                <CardTitle className="text-lg text-white">
                  Production-ready status
                </CardTitle>
              </div>
              <CardDescription className="text-slate-400">
                All analytics requests are routed through the backend API and
                displayed as a centralized campaign control panel.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-6 pb-6">
              <div className="space-y-3 rounded-3xl bg-slate-950/80 p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-300">Backend health</p>
                  <Badge>Online</Badge>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-300">API endpoint</p>
                  <p className="truncate text-right text-white/80">
                    {process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"}
                  </p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Last synced
                </p>
                <p className="mt-3 text-3xl font-semibold text-white">
                  {new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Dashboard refreshes automatically when you reload the page.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 overflow-hidden border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
          <CardHeader className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-2xl text-white">Performance summary</CardTitle>
              <CardDescription className="text-slate-400">
                Key campaign metrics synthesized into actionable insights.
              </CardDescription>
            </div>
            <Badge variant="secondary">Updated now</Badge>
          </CardHeader>
          <CardContent className="px-0 pb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-slate-300">Metric</TableHead>
                  <TableHead className="text-right text-slate-300">Value</TableHead>
                  <TableHead className="text-right text-slate-300">Impact</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Total customers</TableCell>
                  <TableCell className="text-right text-white">
                    {data.total_customers.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right text-slate-400">
                    Core growth driver
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Total orders</TableCell>
                  <TableCell className="text-right text-white">
                    {data.total_orders.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right text-slate-400">
                    Revenue indicator
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Total campaigns</TableCell>
                  <TableCell className="text-right text-white">
                    {data.total_campaigns.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right text-slate-400">
                    Campaign volume
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Open rate</TableCell>
                  <TableCell className="text-right text-white">
                    {overview?.openRate}%
                  </TableCell>
                  <TableCell className="text-right text-slate-400">
                    Engagement signal
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Click rate</TableCell>
                  <TableCell className="text-right text-white">
                    {overview?.clickRate}%
                  </TableCell>
                  <TableCell className="text-right text-slate-400">
                    Conversion potential
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="justify-between gap-3 p-6 text-sm text-slate-400">
            <span>Powered by backend analytics data.</span>
            <span>Ready for production deployment.</span>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
