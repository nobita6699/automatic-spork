
export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  duration: string;
  description: string;
  posterUrl: string;
  coverUrl: string;
  genres: string[];
  languages: string[];
  type: 'Movie' | 'Web Series';
  streamLinks: { server: string; url: string }[];
  downloadLinks: {
    quality: string;
    links: { mirror: string; url: string }[];
  }[];
}
