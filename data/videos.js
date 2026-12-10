// Real YouTube videos (links web search se liye gaye hain).
// Video YouTube app/browser mein khulti hai, koi library nahi chahiye.
export const videoTopics = [
  { id: 'bujo', name: 'Bullet Journal', keywords: ['bullet', 'journal', 'planner', 'habit'] },
  { id: 'washi', name: 'Washi Tape', keywords: ['washi', 'tape'] },
  { id: 'cards', name: 'Cards', keywords: ['card', 'greeting', 'birthday'] },
  { id: 'scrapbook', name: 'Scrapbook', keywords: ['scrapbook', 'memory', 'album', 'collage'] },
  { id: 'lettering', name: 'Lettering', keywords: ['letter', 'calligraph', 'brush pen', 'marker'] },
  { id: 'watercolor', name: 'Watercolor', keywords: ['watercolor', 'watercolour', 'paint', 'brush'] },
];

export const videos = [
  { youtubeId: 'zh5-qtMdXHg', topicId: 'bujo', title: 'Starting your first bullet journal: a step-by-step guide' },
  { youtubeId: 'DdjrG5O7grg', topicId: 'bujo', title: 'Bullet Journal basics for beginners (in 60 seconds)' },
  { youtubeId: 'QcToIZsluSo', topicId: 'bujo', title: 'A simple, minimalist bullet journal setup' },

  { youtubeId: 'GtevItcD7uE', topicId: 'washi', title: '7 ways to use washi tape in your bullet journal' },
  { youtubeId: 'Z1XHa-jRZLA', topicId: 'washi', title: 'Clever washi tape ideas for your bullet journal' },
  { youtubeId: '3Gv5vb5uWeM', topicId: 'washi', title: '16 functional ways to use washi tape' },

  { youtubeId: 'WdIhpjXFuUw', topicId: 'cards', title: 'Easy & beautiful birthday card ideas (handmade)' },
  { youtubeId: 'eT96w383zdE', topicId: 'cards', title: 'DIY handmade birthday greeting card' },
  { youtubeId: 'Wc5C0icEFbU', topicId: 'cards', title: 'Simple and easy greeting card design for beginners' },

  { youtubeId: 'ZsS2qinhCxA', topicId: 'scrapbook', title: 'Basic elements of a scrapbook page' },
  { youtubeId: 'OBYU3B4IpOM', topicId: 'scrapbook', title: 'How to create your first scrapbook page, step by step' },
  { youtubeId: '7RHhm0nB6tw', topicId: 'scrapbook', title: 'Scrapbooking for beginners: easy step-by-step tutorial' },

  { youtubeId: '1410xsX7bHk', topicId: 'lettering', title: 'Beginner brush lettering with dual brush pens' },
  { youtubeId: '17kd8SXHn18', topicId: 'lettering', title: 'Tombow Fudenosuke calligraphy: A to Z for beginners' },
  { youtubeId: 'eUewdpxHoxU', topicId: 'lettering', title: 'Hand lettering with Tombow dual brush pens' },

  { youtubeId: 'Sj1smvMCvBI', topicId: 'watercolor', title: 'The very first watercolor lesson for beginners' },
  { youtubeId: '3S86y0OPX_Q', topicId: 'watercolor', title: 'Watercolor basics for beginners' },
  { youtubeId: '5ZzzjHo82pw', topicId: 'watercolor', title: 'Very simple watercolor painting tutorial for beginners' },
];

export const videoUrl = (v) => `https://www.youtube.com/watch?v=${v.youtubeId}`;
export const videoThumb = (v) => `https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`;

// Tutorial ke title/description se milti julti videos (max 4)
export function getVideosForTutorial(tutorial) {
  const text = `${tutorial?.title || ''} ${tutorial?.description || ''}`.toLowerCase();
  const topicIds = videoTopics
    .filter((t) => t.keywords.some((k) => text.includes(k)))
    .map((t) => t.id);
  const matched = videos.filter((v) => topicIds.includes(v.topicId));
  if (matched.length > 0) return matched.slice(0, 4);
  // Koi match na mile to har topic ki ek video
  return videoTopics.map((t) => videos.find((v) => v.topicId === t.id)).filter(Boolean).slice(0, 4);
}