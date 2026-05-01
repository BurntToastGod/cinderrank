export type BusinessProfile = {
  id: string;
  ownerId: string;
  businessName: string;
  category: string;
  city: string;
  phone?: string;
  website?: string;
  description?: string;
  services: string[];
  reviewCount: number;
  averageRating: number;
  createdAt: string;
};

export type AuditResult = {
  score: number;
  problems: string[];
  fixes: string[];
};
