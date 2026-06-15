"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { generateMessage } from "@/services/ai";

export default function AICopilotPage() {
  const [prompt, setPrompt] = useState(
    "send msg to customer in active last 2 month discount is 20 percent and msg send to those customers on whatsapp"
  );
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt) {
      setError("Please enter a campaign prompt before generating a message.");
      return;
    }

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await generateMessage(trimmedPrompt);
      setMessage(response.data.message);
    } catch (err: any) {
      console.error(err);
      setError(
        err?.response?.data?.detail || err?.message ||
          "Unable to generate a message. Check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">
              AI campaign copilot
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white">
              Generate segmented campaign messages
            </h1>
            <p className="max-w-2xl text-slate-400">
              Write a natural prompt and the backend will return a campaign-ready message for the targeted segment.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" asChild>
              <Link href="/dashboard">Back to dashboard</Link>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/20">
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between p-6">
            <div>
              <CardTitle className="text-2xl text-white">
                Build a customer message with AI
              </CardTitle>
              <CardDescription className="text-slate-400">
                Ask the backend to generate a tailored marketing message for the segment you describe.
              </CardDescription>
            </div>
            <Badge variant="secondary">Backend AI</Badge>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.32em] text-slate-500">
                      Natural language prompt
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Example: send msg to customer in active last 2 month discount is 20 percent and msg send to those customers on whatsapp
                    </p>
                  </div>
                  <Badge className="text-slate-200">Segment rule</Badge>
                </div>
                <Textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  rows={6}
                  placeholder="Enter a campaign segment and desired message instructions here..."
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-400">
                  The backend AI endpoint will generate the message content for your prompt.
                </p>
                <Button type="submit" disabled={loading}>
                  {loading ? "Generating..." : "Generate message"}
                </Button>
              </div>
            </form>

            {error ? (
              <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
                <p className="font-semibold text-rose-200">Unable to generate message</p>
                <p>{error}</p>
              </div>
            ) : null}

            {message ? (
              <div className="space-y-4 rounded-3xl border border-slate-700/80 bg-slate-950/80 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold text-white">Generated campaign copy</p>
                    <p className="text-sm text-slate-400">
                      Use this message in your communications workflow, or send it via your messaging provider.
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-sm text-slate-300">
                    <Sparkles className="h-4 w-4" /> AI suggested
                  </div>
                </div>
                <div className="whitespace-pre-wrap rounded-3xl border border-slate-800/90 bg-slate-950/90 p-5 text-slate-100">
                  {message}
                </div>
              </div>
            ) : null}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <h2 className="text-base font-semibold text-white">How it works</h2>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Your prompt is sent to the backend AI endpoint, which generates a tailored marketing message based on the segment rule you describe.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <h2 className="text-base font-semibold text-white">Quick tip</h2>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Be specific about customer behavior, timeframe, and channel to produce a better message.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
