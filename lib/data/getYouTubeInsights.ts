const CHANNEL_ID = 'UCD83EL-fvAhaZ8_fKfefunw';

export interface YouTubeVideo {
  title: string;
  url: string;
  publishedAt: string;
  thumbnail?: string;
}

const MOCK_VIDEOS: YouTubeVideo[] = [
  {
    title: '¿Cómo armar una cartera de inversión en 2025? Estrategias para distintos perfiles',
    url: `https://www.youtube.com/channel/${CHANNEL_ID}`,
    publishedAt: '2025-05-01T10:00:00Z',
  },
  {
    title: 'Dólar MEP vs Blue: cuál conviene en el contexto actual',
    url: `https://www.youtube.com/channel/${CHANNEL_ID}`,
    publishedAt: '2025-04-28T10:00:00Z',
  },
  {
    title: 'CEDEARs tecnológicos: ¿todavía tienen recorrido o ya subieron demasiado?',
    url: `https://www.youtube.com/channel/${CHANNEL_ID}`,
    publishedAt: '2025-04-22T10:00:00Z',
  },
];

export async function getYouTubeInsights(): Promise<YouTubeVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) return MOCK_VIDEOS;

  try {
    const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${CHANNEL_ID}&part=snippet&order=date&maxResults=5&type=video`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('YouTube API error');

    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (data.items ?? []).map((item: any) => ({
      title: item.snippet.title,
      url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
      publishedAt: item.snippet.publishedAt,
      thumbnail: item.snippet.thumbnails?.medium?.url,
    }));
  } catch {
    return MOCK_VIDEOS;
  }
}
