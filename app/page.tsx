"use client";

import { useState, useTransition } from "react";
import { getBusinessInsight } from "@/lib/patterns";
import { processImage } from "@/app/actions";
import { Camera, Store, Zap, Package, AlertCircle, CheckCircle2 } from "lucide-react";

export default function Home() {
  const [insight] = useState(() => getBusinessInsight());
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleCapture = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setAnalysis(null);

    const formData = new FormData();
    formData.append("image", file);

    startTransition(async () => {
      const result = await processImage(formData);
      if (result.error) {
        setError(result.error);
      } else if (result.analysis) {
        setAnalysis(result.analysis);
      }
    });
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-amber-500 p-6 rounded-b-3xl shadow-lg border-b border-orange-400">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <Store className="w-8 h-8 text-white" />
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Tindahan Intel</h1>
            <p className="text-orange-100 text-sm font-medium">Ang matalinong katulong ni Boss</p>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 mt-6 space-y-6">
        {/* Proactive Insight Card */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-zinc-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap className="w-16 h-16 text-orange-500" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Business Insight</h2>
          </div>
          <p className="text-lg font-semibold leading-snug">
            {insight}
          </p>
        </div>

        {/* AI Action Center */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-500 dark:text-zinc-400 px-1 uppercase tracking-wider">AI Checkup</h2>
          
          <label className="block">
            <div className={`
              relative cursor-pointer group
              bg-white dark:bg-zinc-900 
              rounded-2xl border-2 border-dashed 
              ${isPending ? 'border-orange-500 bg-orange-50/50' : 'border-slate-200 dark:border-zinc-800 hover:border-orange-400'}
              p-10 transition-all duration-300
            `}>
              <input 
                type="file" 
                accept="image/*" 
                capture="environment" 
                className="hidden" 
                onChange={handleCapture}
                disabled={isPending}
              />
              <div className="flex flex-col items-center gap-4 text-center">
                <div className={`p-4 rounded-full ${isPending ? 'bg-orange-500 animate-bounce' : 'bg-orange-100 dark:bg-orange-900/30'} transition-colors`}>
                  <Camera className={`w-8 h-8 ${isPending ? 'text-white' : 'text-orange-600 dark:text-orange-400'}`} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Kumuha ng Larawan</h3>
                  <p className="text-sm text-slate-500 dark:text-zinc-500">I-scan ang shelf para ma-check ang stock</p>
                </div>
              </div>
            </div>
          </label>
        </div>

        {/* Analysis Result */}
        {(isPending || analysis || error) && (
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-zinc-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-100 dark:border-zinc-800">
              {error ? <AlertCircle className="w-5 h-5 text-red-500" /> : <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
              <h3 className="font-bold">AI Analysis Result</h3>
            </div>

            {isPending ? (
              <div className="space-y-3">
                <div className="h-4 bg-slate-100 dark:bg-zinc-800 rounded animate-pulse w-3/4" />
                <div className="h-4 bg-slate-100 dark:bg-zinc-800 rounded animate-pulse w-1/2" />
                <div className="h-4 bg-slate-100 dark:bg-zinc-800 rounded animate-pulse w-5/6" />
              </div>
            ) : error ? (
              <p className="text-red-500 text-sm font-medium">{error}</p>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-slate-700 dark:text-zinc-300 leading-relaxed italic">
                  "{analysis}"
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-200 dark:border-zinc-800">
            <Package className="w-5 h-5 text-blue-500 mb-2" />
            <p className="text-xs text-slate-500">Inventaryo</p>
            <p className="font-bold text-xl">84%</p>
          </div>
          <div className={`bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-200 dark:border-zinc-800`}>
            <Zap className="w-5 h-5 text-amber-500 mb-2" />
            <p className="text-xs text-slate-500">Today's Goal</p>
            <p className="font-bold text-xl">9/10</p>
          </div>
        </div>
      </div>

      {/* Floating Action Menu (Mobile Navigation) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-slate-200 dark:border-zinc-800 rounded-full p-2 shadow-2xl flex justify-around items-center">
        <button className="p-3 text-orange-500"><Store className="w-6 h-6" /></button>
        <button className="p-3 text-slate-400"><Package className="w-6 h-6" /></button>
        <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/40 -mt-8 border-4 border-slate-50 dark:border-black">
          <Camera className="w-6 h-6 text-white" />
        </div>
        <button className="p-3 text-slate-400"><Zap className="w-6 h-6" /></button>
        <button className="p-3 text-slate-400"><AlertCircle className="w-6 h-6" /></button>
      </nav>
    </main>
  );
}
