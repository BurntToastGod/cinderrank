"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, Copy, Check, FileText, Send } from "lucide-react";

interface PostGeneratorProps {
  businessName: string;
  category: string;
  city: string;
  services: string[];
}

export function PostGenerator({ businessName, category, city, services }: PostGeneratorProps) {
  const [post, setPost] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generatePost = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/generate-post", {
        method: "POST",
        body: JSON.stringify({ businessName, category, city, services }),
      });
      const data = await res.json();
      setPost(data.post);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(post);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Weekly Google Update</h3>
          <p className="text-sm text-zinc-500">Generate a keyword-rich post to keep your profile active.</p>
        </div>
        <Button 
          className="bg-orange-500 text-white hover:bg-orange-600"
          disabled={isLoading}
          onClick={generatePost}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Writing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Post
            </>
          )}
        </Button>
      </div>

      {post && (
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-zinc-200/50 dark:border-zinc-800/50 overflow-hidden">
          <div className="p-4 bg-zinc-100 dark:bg-zinc-800 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-700">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Post Preview</span>
            <Button variant="ghost" size="sm" className="h-8 gap-2" onClick={copyToClipboard}>
              {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
          <CardContent className="p-6">
            <div className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {post}
            </div>
            <div className="mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
              <Button variant="outline" className="gap-2">
                <Send className="w-4 h-4" /> Schedule to Google
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {!post && !isLoading && (
        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
          <FileText className="w-12 h-12 text-zinc-300 mb-4" />
          <h4 className="font-medium text-zinc-400">No post generated yet.</h4>
          <p className="text-xs text-zinc-500 mt-1">Click the button above to create your first weekly update.</p>
        </div>
      )}
    </div>
  );
}
