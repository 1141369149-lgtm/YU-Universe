export const moments = Array.from({ length: 12 }, (_, index) => ({
  id: `moment-${index + 1}`,
  image: `/images/moments/moment-${index + 1}.jpg`,
  caption: {
    zh: ["某个黄昏", "风经过窗边", "今天的颜色", "一小块快乐"][index % 4],
    en: ["A sunset moment", "Wind by the window", "Today's color", "A tiny happiness"][index % 4],
  },
  date: `2026-03-${String(index + 1).padStart(2, "0")}`,
}));
