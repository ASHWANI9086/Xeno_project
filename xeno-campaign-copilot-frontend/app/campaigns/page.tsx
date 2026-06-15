"use client";

import { type FormEvent, useEffect, useMemo, useState } from "react";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createCampaign, getCampaigns, type Campaign } from "@/services/campaigns";
import { getCommunications, type Communication } from "@/services/communications";
import { getCustomers, type Customer } from "@/services/customers";
import { getDashboardData, type DashboardData } from "@/services/analytics";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [analytics, setAnalytics] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    segment_rule: "total_spend > 10000",
    channel: "WhatsApp",
    message: "Send this exclusive discount to your high-value shoppers via WhatsApp.",
  });

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [campaignsResponse, communicationResponse, customersResponse, analyticsResponse] = await Promise.all([
        getCampaigns(),
        getCommunications(),
        getCustomers(),
        getDashboardData(),
      ]);
      setCampaigns(campaignsResponse.data);
      setCommunications(communicationResponse.data);
      setCustomers(customersResponse.data);
      setAnalytics(analyticsResponse.data);
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.detail || err?.message || "Unable to load campaigns.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      await createCampaign({
        name: form.name,
        segment_rule: form.segment_rule,
        channel: form.channel,
        message: form.message,
      });

      const targetedCount = (() => {
        const match = form.segment_rule.match(/total_spend\s*>\s*(\d+(?:\.\d+)?)/);
        if (!match) return 0;
        const threshold = Number(match[1]);
        return customers.filter((customer) => customer.total_spend > threshold).length;
      })();

      setForm({
        name: "",
        segment_rule: "total_spend > 10000",
        channel: "WhatsApp",
        message: "Send this exclusive discount to your high-value shoppers via WhatsApp.",
      });
      setSuccess(
        `Campaign created and dispatched to ${targetedCount} customers via ${form.channel}.`
      );
      await fetchData();
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.detail || err?.message || "Unable to create campaign.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">Campaign operations</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white">AI-powered segment campaigns</h1>
            <p className="max-w-2xl text-slate-400">
              Create a campaign, target shoppers with a rule, and simulate campaign reach through the CRM.
            </p>
          </div>
          <Badge variant="secondary">Campaign builder</Badge>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Card className="overflow-hidden border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
            <CardHeader className="p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl text-white">Create a campaign</CardTitle>
                  <CardDescription className="text-slate-400">
                    Use shopper attributes and spend thresholds to define an audience for messaging.
                  </CardDescription>
                </div>
                <div className="rounded-full bg-slate-950/80 px-3 py-1 text-sm text-slate-300">
                  <Rocket className="inline h-4 w-4" /> Launch
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="space-y-2 text-sm text-slate-200">
                  Campaign name
                  <Input
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Weekend VIP offer"
                    required
                  />
                </label>

                <label className="space-y-2 text-sm text-slate-200">
                  Segment rule
                  <Textarea
                    value={form.segment_rule}
                    onChange={(event) => setForm({ ...form, segment_rule: event.target.value })}
                    rows={4}
                    placeholder={"Enter a segment rule, e.g. total_spend > 10000"}
                    required
                  />
                </label>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-200">
                    Channel
                    <select
                      className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-base text-slate-100 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                      value={form.channel}
                      onChange={(event) => setForm({ ...form, channel: event.target.value })}
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="SMS">SMS</option>
                      <option value="Email">Email</option>
                      <option value="RCS">RCS</option>
                    </select>
                  </label>

                  <label className="space-y-2 text-sm text-slate-200">
                    Message preview
                    <Textarea
                      value={form.message}
                      onChange={(event) => setForm({ ...form, message: event.target.value })}
                      rows={4}
                      placeholder="Enter the message that should go to the targeted audience"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-400">
                    Example supported rule: <span className="text-white">{`total_spend > 10000`}</span>
                  </p>
                  <p className="text-sm text-slate-400">
                    WhatsApp sends will use each customer's mobile phone number from their profile.
                  </p>
                  <Button type="submit" disabled={saving}>
                    {saving ? "Creating..." : "Create campaign"}
                  </Button>
                </div>
              </form>

              {error ? (
                <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
                  <p className="font-semibold text-rose-200">Unable to create campaign</p>
                  <p>{error}</p>
                </div>
              ) : null}

              {success ? (
                <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
                  <p className="font-semibold text-emerald-200">Campaign created</p>
                  <p>{success}</p>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card className="overflow-hidden border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
            <CardHeader className="p-6">
              <CardTitle className="text-2xl text-white">Communication health</CardTitle>
              <CardDescription className="text-slate-400">
                Monitor campaign sends and simulated delivery status for each shopper communication.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Communications</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{communications.length}</p>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Delivered</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{analytics ? analytics.delivered : "—"}</p>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Clicks</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{analytics ? analytics.clicked : "—"}</p>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Failures</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{analytics ? analytics.failed : "—"}</p>
                </div>
              </div>

              <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-400">
                <p className="font-semibold text-white">WhatsApp mobile delivery</p>
                <p className="mt-3">
                  WhatsApp campaigns deliver personalized messages to each customer using their mobile phone number.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <section className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
          <div className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">Campaign pipeline</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Each campaign name, segment, and campaign status is visible here.
                </p>
              </div>
              <Badge variant="secondary">Live list</Badge>
            </div>
          </div>

          <div className="overflow-x-auto px-6 pb-6">
            <table className="min-w-full border-separate border-spacing-0 text-left text-sm text-slate-200">
              <thead>
                <tr className="border-b border-slate-800/80">
                  <th className="py-3 pr-4 font-medium text-slate-400">Campaign</th>
                  <th className="py-3 pr-4 font-medium text-slate-400">Segment</th>
                  <th className="py-3 pr-4 font-medium text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={3} className="py-10 text-center text-slate-400">Loading campaigns...</td>
                  </tr>
                ) : campaigns.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-10 text-center text-slate-400">No campaigns created yet.</td>
                  </tr>
                ) : (
                  campaigns.map((campaign) => (
                    <tr key={campaign.id} className="border-b border-slate-800/80 hover:bg-slate-950/70">
                      <td className="py-4 pr-4 text-white">{campaign.name}</td>
                      <td className="py-4 pr-4 text-slate-300">{campaign.segment_rule}</td>
                      <td className="py-4 text-slate-200">{campaign.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
