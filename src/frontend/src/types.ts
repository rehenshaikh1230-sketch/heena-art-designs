export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  category: "bridal" | "festive" | "arabic" | "indo-arabic" | "modern";
  image: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  eventDate: string;
}

export interface ContactSubmission extends ContactFormData {
  id: number;
  submittedAt: string;
}

export type NavLink = {
  label: string;
  href: string;
};
