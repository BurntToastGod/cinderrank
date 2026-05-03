"use client";

import { useState } from "react";
import { BusinessProfile, AuditResult } from "@/types";
import { auditBusinessProfile } from "@/lib/auditBusinessProfile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, ArrowRight, Star, Globe, MessageSquare, LayoutGrid } from "lucide-react";

interface BusinessAuditProps {
  profile: BusinessProfile;
}

export function BusinessAudit({ profile }: BusinessAuditProps) {
  const audit = auditBusinessProfile(profile);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <Card className="w-full md:w-1/3 bg-white/50 backdrop-blur-sm border-zinc-200/50 dark:bg-zinc-900/50 dark:border-zinc-800/50">
          <CardHeader>
            <CardTitle className="text-xl">Visibility Score</CardTitle>
            <CardDescription>Your current local SEO health</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <div className="relative flex items-center justify-center w-32 h-32">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                  className="text-zinc-100 dark:text-zinc-800"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                  r="42"
                  cx="50"
                  cy="50"
                />
                <circle
                  className={`${
                    audit.score > 80 ? "text-emerald-500" : audit.score > 50 ? "text-amber-500" : "text-rose-500"
                  } transition-all duration-1000 ease-in-out`}
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 42}
                  strokeDashoffset={2 * Math.PI * 42 * (1 - audit.score / 100)}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="42"
                  cx="50"
                  cy="50"
                />
              </svg>
              <span className="absolute text-4xl font-bold">{audit.score}</span>
            </div>
            <p className="mt-4 text-sm font-medium text-zinc-500 uppercase tracking-wider">
              {audit.score > 80 ? "Good" : audit.score > 50 ? "Average" : "Needs Work"}
            </p>
          </CardContent>
        </Card>

        <div className="w-full md:w-2/3 space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            Identified Issues
          </h3>
          <div className="grid gap-3">
            {audit.problems.map((problem, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-rose-50/50 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/30">
                <div className="mt-1 p-1 rounded-full bg-rose-100 dark:bg-rose-900/50">
                  <AlertCircle className="w-3 h-3 text-rose-600 dark:text-rose-400" />
                </div>
                <p className="text-sm text-rose-900 dark:text-rose-200">{problem}</p>
              </div>
            ))}
            {audit.problems.length === 0 && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/30">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <p className="text-sm text-emerald-900 dark:text-emerald-200">No major issues found! You're looking sharp.</p>
              </div>
            )}
          </div>

          <h3 className="text-lg font-semibold flex items-center gap-2 mt-6">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            Recommended Fixes
          </h3>
          <div className="grid gap-3">
            {audit.fixes.map((fix, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/30 group hover:border-emerald-300 transition-colors">
                <div className="mt-1 p-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50">
                  <ArrowRight className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-emerald-900 dark:text-emerald-200 font-medium">{fix}</p>
                  <Button variant="link" className="p-0 h-auto text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                    Apply this fix now →
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Star className="w-4 h-4" />} label="Reviews" value={profile.reviewCount} subValue={`${profile.averageRating} Avg`} />
        <StatCard icon={<Globe className="w-4 h-4" />} label="Website" value={profile.website ? "Linked" : "Missing"} status={profile.website ? "success" : "warning"} />
        <StatCard icon={<LayoutGrid className="w-4 h-4" />} label="Services" value={profile.services.length} subValue="Optimized" />
        <StatCard icon={<MessageSquare className="w-4 h-4" />} label="Pending Replies" value="0" subValue="All caught up" />
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, subValue, status }: { icon: React.ReactNode, label: string, value: string | number, subValue?: string, status?: "success" | "warning" }) {
  return (
    <Card className="bg-zinc-50/50 dark:bg-zinc-900/30 border-zinc-200/50 dark:border-zinc-800/50">
      <CardContent className="p-4 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
          {icon}
          <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold">{value}</span>
          {subValue && <span className="text-xs text-zinc-400">{subValue}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
