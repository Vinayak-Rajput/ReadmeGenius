export interface ReadmeConfig {
  tone: 'professional' | 'casual' | 'enthusiastic';
  includeBadges: boolean;
  includeTableOfContents: boolean;
  includeEmoji: boolean;
}

export interface GeneratedContent {
  markdown: string;
}
