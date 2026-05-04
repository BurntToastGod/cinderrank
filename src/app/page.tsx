"use client";

import { useState } from "react";
import { BusinessProfile } from "@/types";
import { BusinessForm } from "@/components/BusinessForm";
import { BusinessAudit } from "@/components/BusinessAudit";
import { ReviewReplyGenerator } from "@/components/ReviewReplyGenerator";
import { PostGenerator } from "@/components/PostGenerator";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Flame, Plus, Settings, LogOut, LayoutDashboard, BarChart3, MessageCircle, FileText } from "lucide-react";

export default function Home() {
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleProfileSubmit = (newProfile: BusinessProfile) => {
    setProfile(newProfile);
    setActiveTab("dashboard");
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      {/* Sidebar / Navigation */}
      <div className="fixed left-0 top-0 h-full w-64 border-r border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-black p-6 flex flex-col gap-8 hidden lg:flex">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-orange-500 text-white">
            <Flame className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">CinderRank</h1>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          <NavButton icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
          <NavButton icon={<BarChart3 className="w-4 h-4" />} label="Competitors" active={activeTab === "competitors"} onClick={() => setActiveTab("competitors")} />
          <NavButton icon={<MessageCircle className="w-4 h-4" />} label="Reviews" active={activeTab === "reviews"} onClick={() => setActiveTab("reviews")} />
          <NavButton icon={<FileText className="w-4 h-4" />} label="AI Posts" active={activeTab === "posts"} onClick={() => setActiveTab("posts")} />
          <div className="mt-4 pt-4 border-t border-zinc-200/50 dark:border-zinc-800/50">
            <NavButton icon={<Settings className="w-4 h-4" />} label="Settings" active={activeTab === "settings"} onClick={() => setActiveTab("settings")} />
          </div>
        </nav>

        <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30">
          <p className="text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wider mb-1">Starter Plan</p>
          <p className="text-sm text-orange-900 dark:text-orange-200 mb-3">Upgrade for AI auto-posting and deep competitor tracking.</p>
          <Button size="sm" className="w-full bg-orange-500 text-white hover:bg-orange-600">Upgrade Now</Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="lg:pl-64 flex flex-col min-h-screen">
        <header className="h-16 border-b border-zinc-200/50 dark:border-zinc-800/50 bg-white/80 dark:bg-black/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="lg:hidden flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="font-bold">CinderRank</span>
          </div>
          <div className="flex-1 lg:block hidden">
            <h2 className="font-medium text-zinc-500">
              Welcome back, <span className="text-zinc-900 dark:text-zinc-50 font-semibold">{profile?.businessName || "Owner"}</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-xs font-normal border-zinc-200 dark:border-zinc-800">
              Credits: 10/50
            </Badge>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Settings className="w-4 h-4" />
            </Button>
            <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto w-full flex-1">
          {!profile ? (
            <div className="flex flex-col items-center justify-center py-12 gap-8">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Let's audit your business</h2>
                <p className="text-zinc-500">Complete your profile to see where you stand in local search results.</p>
              </div>
              <BusinessForm onSubmit={handleProfileSubmit} />
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">{profile.businessName}</h2>
                  <p className="text-zinc-500">{profile.category} • {profile.city}</p>
                </div>
                <Button variant="outline" onClick={() => setProfile(null)} className="gap-2">
                  <Plus className="w-4 h-4" /> Change Business
                </Button>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full lg:w-auto grid-cols-4 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl">
                  <TabsTrigger value="dashboard" className="rounded-lg">Audit</TabsTrigger>
                  <TabsTrigger value="competitors" className="rounded-lg">Competitors</TabsTrigger>
                  <TabsTrigger value="reviews" className="rounded-lg">Reviews</TabsTrigger>
                  <TabsTrigger value="posts" className="rounded-lg">AI Posts</TabsTrigger>
                </TabsList>
                
                <TabsContent value="dashboard" className="mt-8 border-none p-0 focus-visible:ring-0">
                  <BusinessAudit profile={profile} />
                </TabsContent>

                <TabsContent value="competitors" className="mt-8">
                  <PlaceholderView title="Competitor Tracker" description="See how you rank against local competitors in real-time." />
                </TabsContent>

                <TabsContent value="reviews" className="mt-8">
                  <ReviewReplyGenerator businessName={profile.businessName} services={profile.services} />
                </TabsContent>

                <TabsContent value="posts" className="mt-8">
                  <PostGenerator 
                    businessName={profile.businessName} 
                    category={profile.category} 
                    city={profile.city} 
                    services={profile.services} 
                  />
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function NavButton({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
        active 
          ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900 shadow-lg shadow-zinc-200 dark:shadow-none" 
          : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-50"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function PlaceholderView({ title, description }: { title: string, description: string }) {
  return (
    <Card className="border-dashed bg-transparent border-zinc-200 dark:border-zinc-800 py-12">
      <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
        <div className="p-4 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400">
          <Plus className="w-8 h-8" />
        </div>
        <div className="max-w-xs space-y-1">
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-zinc-500">{description}</p>
        </div>
        <Button className="bg-orange-500 text-white hover:bg-orange-600">Unlock Feature</Button>
      </CardContent>
    </Card>
  );
}
