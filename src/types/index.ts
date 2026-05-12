export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'user' | 'admin';
  businessType?: string;
  projectType?: string;
  budget?: number;
  features?: string[];
  designStyle?: string;
  onboardingCompleted: boolean;
  createdAt: any;
  updatedAt: any;
}

export interface WebsiteTemplate {
  id: string;
  name: string;
  description: string;
  businessType: string;
  price: number;
  features: string[];
  thumbnailUrl: string;
  previewUrl: string;
  category: 'Basic' | 'Normal' | 'Advanced' | 'Premium';
  tags: string[];
  isAiPowered: boolean;
  stats: {
    views: number;
    saves: number;
  };
}

export interface Order {
  id: string;
  userId: string;
  templateId: string;
  status: 'pending' | 'in-progress' | 'completed' | 'rejected';
  requirements: string;
  referenceFiles: string[];
  totalPrice: number;
  createdAt: any;
  updatedAt: any;
}
