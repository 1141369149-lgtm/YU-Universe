export const copy = {
  zh: {
    nav: {
      home: "Home 首页",
      about: "关于我",
      videos: "Videos 视频",
      moments: "Moments 碎片",
      articles: "Articles 文章",
      mars: "Mars 火星",
      contact: "Contact 联系",
    },
    buttons: {
      viewVideos: "查看视频",
      exploreMoments: "看看碎片",
      moreVideos: "更多视频",
      moreMoments: "更多碎片",
      readMore: "阅读全文",
      original: "公众号原文",
      backVideos: "返回视频目录",
      backArticles: "返回文章列表",
      all: "全部",
    },
    home: {
      subtitle: "生活 · 影像 · 音乐 · 美好",
      tags: ["喜欢记录", "热爱生活", "美好收集者", "火星人"],
      aboutTitle: "关于我",
      about:
        "YU，一个喜欢记录生活的人。喜欢把日常里的光、风、音乐、照片和一些突然闪亮的瞬间收藏起来。对我来说，记录不是为了证明什么，而是为了把那些小小的、真实的、美好的东西留下。",
      keywords: ["记录生活", "收藏瞬间", "喜欢音乐", "偏爱黄昏", "热爱自由", "温柔但有力量"],
      featured: "视频作品",
      moments: "生活与灵感碎片",
      happiness: "美好清单",
      marsTitle: "火星",
      marsText:
        "有些声音像一束光，会在普通日子里留下回响。华晨宇给我的影响，不只是舞台上的热烈，也是面对生活时更多一点勇气、自由和表达自己的力量。",
      contactText: "如果你也喜欢记录生活里的闪光，欢迎来找我。",
    },
    pages: {
      videosTitle: "视频作品",
      videosIntro: "这里收集生活、日常、音乐和火星相关的影像记录。",
      articlesTitle: "文章",
      articlesIntro: "一些写下来的心情、观察与生活里的闪光。",
      momentsTitle: "生活碎片",
      momentsIntro: "像把日常冲洗成一面温柔的照片墙。",
      marsIntro: "关于舞台、声音、陪伴和那些留在生命里的能量。",
      contactTitle: "联系我",
      notFound: "没有找到这个小宇宙入口。",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      videos: "Videos",
      moments: "Moments",
      articles: "Articles",
      mars: "Mars",
      contact: "Contact",
    },
    buttons: {
      viewVideos: "View Videos",
      exploreMoments: "Explore Moments",
      moreVideos: "More Videos",
      moreMoments: "More Moments",
      readMore: "Read More",
      original: "Original Article",
      backVideos: "Back to Videos",
      backArticles: "Back to Articles",
      all: "All",
    },
    home: {
      subtitle: "Life · Video · Music · Moments",
      tags: ["Life Recorder", "Moment Collector", "Music Lover", "Martian"],
      aboutTitle: "About",
      about:
        "YU, someone who loves recording life. I like collecting the light, the wind, the music, the photos, and those suddenly shining moments in everyday life. For me, recording is not about proving anything. It is about keeping the small, real, and beautiful things that matter.",
      keywords: ["Life Recording", "Moment Collecting", "Music", "Sunset", "Freedom", "Soft but Strong"],
      featured: "Featured Videos",
      moments: "Moments & Inspirations",
      happiness: "My Little Happiness",
      marsTitle: "Mars",
      marsText:
        "Some voices feel like a beam of light, echoing through ordinary days. Hua Chenyu means more to me than a passionate stage. He gave me a little more courage, freedom, and strength to express myself.",
      contactText: "If you also love collecting the little sparks in life, feel free to reach out.",
    },
    pages: {
      videosTitle: "Videos",
      videosIntro: "A collection of life, daily, music, and Mars-related video memories.",
      articlesTitle: "Articles",
      articlesIntro: "Thoughts, observations, and little sparks from everyday life.",
      momentsTitle: "Moments",
      momentsIntro: "A gentle photo wall made from everyday fragments.",
      marsIntro: "About stage lights, voices, companionship, and the energy left in life.",
      contactTitle: "Contact",
      notFound: "This corner of the universe was not found.",
    },
  },
};

export const t = (value, lang) => {
  if (typeof value === "string") return value;
  return value?.[lang] ?? value?.zh ?? "";
};
