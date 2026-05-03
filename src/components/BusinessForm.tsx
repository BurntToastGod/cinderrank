"use client";

import { useState } from "react";
import { BusinessProfile } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface BusinessFormProps {
  onSubmit: (profile: BusinessProfile) => void;
  initialData?: Partial<BusinessProfile>;
}

export function BusinessForm({ onSubmit, initialData }: BusinessFormProps) {
  const [formData, setFormData] = useState({
    businessName: initialData?.businessName || "",
    category: initialData?.category || "",
    city: initialData?.city || "",
    website: initialData?.website || "",
    description: initialData?.description || "",
    services: initialData?.services?.join(", ") || "",
    reviewCount: initialData?.reviewCount || 0,
    averageRating: initialData?.averageRating || 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      id: "mock-id",
      ownerId: "mock-owner",
      ...formData,
      services: formData.services.split(",").map(s => s.trim()).filter(s => s !== ""),
      createdAt: new Date().toISOString(),
    } as BusinessProfile);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-white/50 backdrop-blur-sm border-zinc-200/50 dark:bg-zinc-900/50 dark:border-zinc-800/50">
      <CardHeader>
        <CardTitle>Business Profile</CardTitle>
        <CardDescription>Enter your business details to get an instant visibility audit.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name</Label>
              <Input
                id="businessName"
                placeholder="e.g. Acme Landscaping"
                value={formData.businessName}
                onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                placeholder="e.g. Landscaper"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                placeholder="e.g. Austin"
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Website (Optional)</Label>
              <Input
                id="website"
                placeholder="https://example.com"
                value={formData.website}
                onChange={e => setFormData({ ...formData, website: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Business Description</Label>
            <Textarea
              id="description"
              placeholder="Tell us what you do..."
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="services">Services (comma separated)</Label>
            <Input
              id="services"
              placeholder="e.g. Mowing, Trimming, Sod installation"
              value={formData.services}
              onChange={e => setFormData({ ...formData, services: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="reviewCount">Total Reviews</Label>
              <Input
                id="reviewCount"
                type="number"
                value={formData.reviewCount}
                onChange={e => setFormData({ ...formData, reviewCount: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="averageRating">Average Rating</Label>
              <Input
                id="averageRating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.averageRating}
                onChange={e => setFormData({ ...formData, averageRating: parseFloat(e.target.value) || 0 })}
              />
            </div>
          </div>

          <Button type="submit" className="w-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
            Run Audit
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
