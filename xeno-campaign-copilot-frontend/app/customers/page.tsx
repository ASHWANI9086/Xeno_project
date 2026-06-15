"use client";

import { type FormEvent, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createCustomer, getCustomers, type Customer } from "@/services/customers";
import { createOrder } from "@/services/orders";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    spend: "0",
  });

  const fetchCustomers = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getCustomers();
      setCustomers(response.data);
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.detail || err?.message || "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchCustomers();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await createCustomer({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        city: form.city || undefined,
      });

      const spendAmount = parseFloat(form.spend || "0");
      if (response.data.id && spendAmount > 0) {
        await createOrder({
          customer_id: response.data.id,
          amount: spendAmount,
        });
      }

      setForm({ name: "", email: "", phone: "", city: "", spend: "0" });
      setSuccess("Customer added successfully.");
      await fetchCustomers();
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.detail || err?.message || "Unable to add customer.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">Customer data</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white">AI-native shopper ingestion</h1>
            <p className="max-w-2xl text-slate-400">
              Add shoppers, explore customer segments, and seed the CRM with real shopper profiles.
            </p>
          </div>
          <Badge variant="secondary">CRM audience</Badge>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <Card className="overflow-hidden border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
            <CardHeader className="p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl text-white">Add a new shopper</CardTitle>
                  <CardDescription className="text-slate-400">
                    Ingest customer profiles instantly. Use this data to power segments, campaigns and analytics.
                  </CardDescription>
                </div>
                <div className="rounded-full bg-slate-950/80 px-3 py-1 text-sm text-slate-300">
                  <Plus className="inline h-4 w-4" /> New profile
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-200">
                    Name
                    <Input
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      placeholder="Aria Patel"
                      required
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-200">
                    Email
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      placeholder="aria@brand.com"
                      required
                    />
                  </label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-200">
                    Phone
                    <Input
                      value={form.phone}
                      onChange={(event) => setForm({ ...form, phone: event.target.value })}
                      placeholder="+1 555 012 3456"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-200">
                    City
                    <Input
                      value={form.city}
                      onChange={(event) => setForm({ ...form, city: event.target.value })}
                      placeholder="Los Angeles"
                    />
                  </label>
                </div>

                <label className="space-y-2 text-sm text-slate-200">
                  Total spend
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.spend}
                    onChange={(event) => setForm({ ...form, spend: event.target.value })}
                    placeholder="0"
                  />
                  <p className="text-xs text-slate-500">
                    Add shopper spend to make segmentation rules like <span className="text-white">total_spend &gt; 10000</span> work.
                  </p>
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-400">
                    Shopper ingestion populates the CRM audience and makes segmentation actionable.
                  </p>
                  <Button type="submit" disabled={saving}>
                    {saving ? "Saving..." : "Add shopper"}
                  </Button>
                </div>
              </form>

              {error ? (
                <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
                  <p className="font-semibold text-rose-200">Unable to save shopper</p>
                  <p>{error}</p>
                </div>
              ) : null}

              {success ? (
                <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
                  <p className="font-semibold text-emerald-200">Success</p>
                  <p>{success}</p>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card className="overflow-hidden border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
            <CardHeader className="p-6">
              <CardTitle className="text-2xl text-white">Shopper audience</CardTitle>
              <CardDescription className="text-slate-400">
                Track customer profiles that feed segmentation and campaign reach.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Profiles</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{customers.length}</p>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Average spend</p>
                  <p className="mt-3 text-3xl font-semibold text-white">
                    {customers.length > 0 ? `$${(customers.reduce((sum, customer) => sum + customer.total_spend, 0) / customers.length).toFixed(2)}` : "—"}
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-400">
                <p className="font-semibold text-white">Segmentation prompt</p>
                <p className="mt-3">
                  Use customer attributes and spend to find high-value shoppers for WhatsApp, SMS, or email campaigns.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <section className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
          <div className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">Shopper profiles</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Profiles imported into the CRM are the foundation of every campaign and segment.
                </p>
              </div>
              <Badge variant="secondary">Fresh data</Badge>
            </div>
          </div>

          <div className="overflow-x-auto px-6 pb-6">
            <table className="min-w-full border-separate border-spacing-0 text-left text-sm text-slate-200">
              <thead>
                <tr className="border-b border-slate-800/80">
                  <th className="py-3 pr-4 font-medium text-slate-400">Name</th>
                  <th className="py-3 pr-4 font-medium text-slate-400">Email</th>
                  <th className="py-3 pr-4 font-medium text-slate-400">Phone</th>
                  <th className="py-3 pr-4 font-medium text-slate-400">City</th>
                  <th className="py-3 text-right font-medium text-slate-400">Spend</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-400">Loading customers...</td>
                  </tr>
                ) : customers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-400">No shoppers found. Add one using the form above.</td>
                  </tr>
                ) : (
                  customers.map((customer) => (
                    <tr key={customer.id} className="border-b border-slate-800/80 hover:bg-slate-950/70">
                      <td className="py-4 pr-4 text-white">{customer.name}</td>
                      <td className="py-4 pr-4 text-slate-300">{customer.email}</td>
                      <td className="py-4 pr-4 text-slate-300">{customer.phone || "—"}</td>
                      <td className="py-4 pr-4 text-slate-300">{customer.city || "—"}</td>
                      <td className="py-4 text-right text-white">${customer.total_spend.toFixed(2)}</td>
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
