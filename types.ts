import React from 'react';

export interface ServicePlan {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
  color: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}