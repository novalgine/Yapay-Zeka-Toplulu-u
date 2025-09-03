
export enum Rank {
  Cırak = "Çırak",
  Uygulayıcı = "Uygulayıcı",
  Geliştirici = "Geliştirici",
  Uzman = "Uzman",
  Mentor = "Mentor",
}

export interface User {
  id: number;
  name: string;
  handle: string;
  avatarUrl: string;
  rank: Rank;
  karma: number;
  badges: Badge[];
  bio: string;
  createdAt: string;
}

export interface Post {
  id: number;
  authorId: number;
  title: string;
  body: string;
  channel: string;
  tags: string[];
  status: 'open' | 'solved';
  solutionId?: number | null;
  upvotes: number;
  commentsCount: number;
  createdAt: string;
}

export interface Comment {
  id: number;
  postId: number;
  authorId: number;
  body: string;
  isSolution: boolean;
  upvotes: number;
  createdAt: string;
  avgPeerRating: number;
}

export interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
}

export type View = 
  | { type: 'home' }
  | { type: 'post'; postId: number }
  | { type: 'profile'; userId: number }
  | { type: 'leaderboard' };

export type Filter = {
  type: 'all' | 'channel' | 'tag';
  value: string;
};

export type Sort = 'latest' | 'popular' | 'solved';
