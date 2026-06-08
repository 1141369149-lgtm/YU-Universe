export const categories = [
  { id: "all", zh: "全部", en: "All" },
  { id: "life", zh: "生活记录", en: "Life" },
  { id: "daily", zh: "日常", en: "Daily" },
  { id: "music", zh: "音乐", en: "Music" },
  { id: "mars", zh: "火星", en: "Mars" },
  { id: "other", zh: "其他", en: "Other" },
];

export const videos = [
  {
    id: "video-1",
    title: { zh: "黄昏散步", en: "A Sunset Walk" },
    categoryId: "life",
    category: { zh: "生活记录", en: "Life" },
    date: "2026-01-01",
    description: { zh: "把风和夕阳都放进镜头里。", en: "Putting the wind and sunset into the frame." },
    detail: { zh: "一次普通但发光的散步，记录路边的影子、慢下来的云和那天刚刚好的温度。", en: "An ordinary but glowing walk, with roadside shadows, slow clouds, and a just-right temperature." },
    cover: "/images/videos/covers/video-1.jpg",
    preview: "/videos/previews/video-1-preview.mp4",
    videoUrl: "/videos/full/video-1.mp4",
    featured: true,
    isMars: false,
  },
  {
    id: "video-2",
    title: { zh: "城市里的小片段", en: "Tiny City Cuts" },
    categoryId: "daily",
    category: { zh: "日常", en: "Daily" },
    date: "2026-01-08",
    description: { zh: "路过街角，也路过一点点心情。", en: "Passing corners, passing little moods." },
    detail: { zh: "地铁、咖啡、窗边光线和城市噪声，被剪成一段轻轻的日常。", en: "Subway rides, coffee, window light, and city noise cut into a soft daily note." },
    cover: "/images/videos/covers/video-2.jpg",
    preview: "/videos/previews/video-2-preview.mp4",
    videoUrl: "/videos/full/video-2.mp4",
    featured: true,
    isMars: false,
  },
  {
    id: "video-3",
    title: { zh: "火星现场回声", en: "Echoes from Mars" },
    categoryId: "mars",
    category: { zh: "火星", en: "Mars" },
    date: "2026-01-15",
    description: { zh: "那些舞台灯光落下来的瞬间。", en: "The moments when stage lights fell." },
    detail: { zh: "把演唱会现场的热烈、合唱和灯光切成一份记忆。", en: "A memory cut from concert heat, chorus, and stage lights." },
    cover: "/images/videos/covers/video-3.jpg",
    preview: "/videos/previews/video-3-preview.mp4",
    videoUrl: "/videos/full/video-3.mp4",
    featured: true,
    isMars: true,
  },
  ...Array.from({ length: 9 }, (_, index) => {
    const n = index + 4;
    const kinds = ["life", "daily", "music", "mars", "other"];
    const kind = kinds[index % kinds.length];
    const categoryMap = {
      life: { zh: "生活记录", en: "Life" },
      daily: { zh: "日常", en: "Daily" },
      music: { zh: "音乐", en: "Music" },
      mars: { zh: "火星", en: "Mars" },
      other: { zh: "其他", en: "Other" },
    };
    return {
      id: `video-${n}`,
      title: { zh: `影像碎片 ${n}`, en: `Video Fragment ${n}` },
      categoryId: kind,
      category: categoryMap[kind],
      date: `2026-02-${String(index + 1).padStart(2, "0")}`,
      description: { zh: "一个可以稍后替换成真实内容的视频占位。", en: "A placeholder ready for your real video story." },
      detail: { zh: "这里可以写这支视频背后的心情、拍摄地点、音乐和想留下的记忆。", en: "Add the mood, place, music, and memory behind this video here." },
      cover: `/images/videos/covers/video-${n}.jpg`,
      preview: `/videos/previews/video-${n}-preview.mp4`,
      videoUrl: `/videos/full/video-${n}.mp4`,
      featured: false,
      isMars: kind === "mars",
    };
  }),
];
