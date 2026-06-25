/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  longDescription?: string;
  highlights?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'heating' | 'plumbing' | 'bathroom';
  imageUrl: string;
  description: string;
  completionDate?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  content: string;
  date: string;
  location?: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  urgency: 'routine' | 'urgent' | 'emergency';
}
