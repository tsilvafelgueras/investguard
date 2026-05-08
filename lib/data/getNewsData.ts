import type { NewsItem } from '@/types/marketData';
import { MOCK_NEWS } from './mockNews';

interface GNewsArticle {
  title: string;
  description: string;
  source: { name: string; url: string };
  url: string;
  publishedAt: string;
}

export async function getNewsData(query?: string): Promise<NewsItem[]> {
  const apiKey = process.env.GNEWS_API_KEY;

  if (!apiKey) {
    if (query) {
      const q = query.toLowerCase();
      return MOCK_NEWS.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return MOCK_NEWS;
  }

  try {
    const searchQuery = query ?? 'argentina inversiones economia mercados';
    const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(searchQuery)}&lang=es&country=ar&max=10&apikey=${apiKey}`;

    const res = await fetch(url, { next: { revalidate: 600 } });
    if (!res.ok) throw new Error('GNews API error');

    const data: { articles: GNewsArticle[] } = await res.json();

    return data.articles.map((a) => ({
      title: a.title,
      summary: a.description,
      source: a.source.name,
      url: a.url,
      publishedAt: a.publishedAt,
      sentiment: 'neutral' as const,
      tags: [],
    }));
  } catch {
    return MOCK_NEWS;
  }
}
