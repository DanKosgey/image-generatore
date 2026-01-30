
export interface ShopProfile {
  name: string;
  industry: string;
  brandColors: string;
  uniqueSellingPoints: string;
  mission: string;
  targetAudience: string;
}

export enum VisualStyle {
  HERO = 'Product Hero Shot',
  LIFESTYLE = 'Lifestyle Integration',
  BEFORE_AFTER = 'Problem vs Solution',
  UGC = 'Authentic UGC Style',
  INFOGRAPHIC = 'Product Infographic',
  MINIMALIST = 'Minimalist Design',
  VIBRANT = 'Vibrant & Energetic',
  LUXURY = 'Luxury Premium',
  SEASONAL = 'Seasonal/Trending',
  STORY = 'Customer Story'
}

export enum MarketingFramework {
  PAS = 'Problem-Agitate-Solution',
  FBP = 'Feature-Benefit-Proof',
  STORY = 'Story-Based Narrative',
  URGENCY = 'Urgency-Driven',
  VALUE = 'Value Comparison',
  SOCIAL_PROOF = 'Social Proof',
  EDUCATIONAL = 'Educational/Tips',
  EMOTIONAL = 'Emotional Appeal',
  CHALLENGE = 'Challenge-Based',
  QUESTION = 'Question-Led'
}

export enum TimeOfDay {
  MORNING = 'Morning (Inspiration)',
  AFTERNOON = 'Afternoon (Solution)',
  EVENING = 'Evening (Unwind)'
}

export enum ContentType {
  AD = 'Sales Ad',
  FACT = 'Educational "Did you know?"',
  BEHIND_SCENES = 'Behind the Scenes'
}

export interface AdCampaign {
  id: string;
  productName: string;
  contentType: ContentType;
  visualStyle: VisualStyle;
  framework: MarketingFramework;
  timeContext: TimeOfDay;
  imageUrl?: string;
  adCopy?: any[];
  createdAt: number;
}

export enum BrandTone {
  FRIENDLY = 'Friendly',
  PROFESSIONAL = 'Professional',
  BOLD = 'Bold',
  LUXURIOUS = 'Luxurious',
  PUNCHY = 'Punchy & Fast'
}
