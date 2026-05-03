"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Copy, Check } from "lucide-react";

interface ReviewReplyGeneratorProps {
  businessName: string;
  services: string[];
}

export function ReviewReplyGenerator({ businessName, services }: ReviewReplyGeneratorProps) {
  const [review, setReview] = useState("");
  const [reply, setReply] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateReply = async () => {
    if (!review) return;
    setIsLoading(true);
    try {
      const res = await fetch("/api/review-reply", {
        method: "POST",
        body: JSON.stringify({ review, businessName, services }),
      });
      const data = await res.json();
      setReply(data.reply);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-4 duration-500">
      <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-zinc-200/50 dark:border-zinc-800/50">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-orange-500" />
            Customer Review
          </CardTitle>
          <CardDescription>Paste the review you want to reply to.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="e.g. 'Great service! The technician was very professional and fixed my AC in no time.'"
            className="min-h-[150px] resize-none"
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />
          <Button 
            className="w-full bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
            disabled={isLoading || !review}
            onClick={generateReply}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate AI Reply
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <Card className={`transition-all duration-500 ${reply ? "opacity-100 scale-100" : "opacity-50 scale-95 pointer-events-none"} bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-zinc-200/50 dark:border-zinc-800/50`}>
        <CardHeader>
          <CardTitle className="text-lg">AI Generated Reply</CardTitle>
          <CardDescription>Optimized for trust and local SEO.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="min-h-[150px] p-4 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-sm leading-relaxed">
            {reply || "Generated reply will appear here..."}
          </div>
          <Button 
            variant="outline" 
            className="w-full gap-2" 
            onClick={copyToClipboard}
            disabled={!reply}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy to Clipboard
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// I need to import MessageCircle, so I'll add it.
import { MessageCircle } from "lucide-react";
