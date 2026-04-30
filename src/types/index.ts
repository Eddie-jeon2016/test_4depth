export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  imageUrl?: string;
  createdAt: string;
}

export interface PressArticle {
  id: number;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  thumbnailUrl?: string;
}

export interface Inquiry {
  name: string;
  company: string;
  phone: string;
  email: string;
  content: string;
}

export interface CareerPost {
  id: number;
  title: string;
  department: string;
  type: string;
  deadline: string;
}
