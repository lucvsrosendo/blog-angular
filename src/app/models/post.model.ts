export type PostCategory = 'Angular' | 'Frontend' | 'Arquitetura' | 'Carreira';

export interface Post {
  readonly id: number;
  readonly title: string;
  readonly excerpt: string;
  readonly content: readonly string[];
  readonly author: string;
  readonly publishedAt: string;
  readonly readingTime: number;
  readonly category: PostCategory;
  readonly tags: readonly string[];
  readonly accentClass: string;
}

export interface CategorySummary {
  readonly name: PostCategory;
  readonly total: number;
}
