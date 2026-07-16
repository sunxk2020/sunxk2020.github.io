export const siteData = Object.freeze({
  profile: {
    name: "Xiaokun Sun",
    nativeName: "孙霄鹍",
    role: "Master Student",
    affiliation: "University of Science and Technology of China",
    affiliationShort: "USTC",
    advisor: "Prof. Linli Xu",
    statement:
      "I study how multimodal models perceive, understand, and reason over time.",
    bio: "I am a Master Student at the University of Science and Technology of China, advised by Prof. Linli Xu. My research focuses on building perceptive and reliable multimodal models for video understanding and reasoning.",
    interests: [
      "Video-LLMs",
      "Multimodal Reasoning",
      "Video Understanding",
      "Visual Perception",
    ],
  },
  links: {
    github: "https://github.com/sunxk2020",
    scholar:
      "https://scholar.google.com/citations?user=KYOnjMoAAAAJ&hl=en",
  },
  news: [
    {
      date: "2026-03",
      text: "Released FrameRepeat, a lightweight framework for mitigating visual forgetting in video reasoning.",
      url: "https://arxiv.org/abs/2603.16256",
    },
    {
      date: "2026-01",
      text: "Released MVP, a self-supervised masked video prediction objective for Video-LLMs.",
      url: "https://arxiv.org/abs/2601.03781",
    },
  ],
  publications: [
    {
      title:
        "When Thinking Hurts: Mitigating Visual Forgetting in Video Reasoning via Frame Repetition",
      authors: ["Xiaokun Sun", "Yubo Wang", "Haoyu Cao", "Linli Xu"],
      venue: "arXiv",
      year: 2026,
      summary:
        "FrameRepeat automatically identifies and reinforces important frames to reduce visual forgetting during long-form video reasoning.",
      image: "assets/images/paper-framerepeat.svg",
      imageAlt:
        "Abstract frame sequence illustrating reinforced visual evidence",
      resources: { paper: "https://arxiv.org/abs/2603.16256" },
    },
    {
      title:
        "MVP: Enhancing Video Large Language Models via Self-supervised Masked Video Prediction",
      authors: ["Xiaokun Sun", "Zezhong Wu", "Zewen Ding", "Linli Xu"],
      venue: "arXiv",
      year: 2026,
      summary:
        "MVP improves temporal and causal understanding by training Video-LLMs to recover masked continuous video segments.",
      image: "assets/images/paper-mvp.svg",
      imageAlt:
        "Abstract timeline with a masked segment reconstructed from neighboring frames",
      resources: { paper: "https://arxiv.org/abs/2601.03781" },
    },
  ],
  experience: [],
  education: [
    {
      degree: "Master Student",
      institution: "University of Science and Technology of China",
      location: "China",
    },
  ],
});
