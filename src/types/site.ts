
export interface SocialLink {
  name: string;
  url: string;
  icon?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  language: string;
  author: string;
  email?: string;
  navigation: NavigationItem[];
  socialLinks: SocialLink[];
  banner: {
    enabled: boolean;
    title: string;
    description: string;
    image?: string;
  };
}

export type ThemeMode = 'light' | 'dark' | 'system';