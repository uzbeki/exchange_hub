import type { GuideProfile, Testimonial } from "./types";

/** PLACEHOLDER bio — replace with the guide's real story, photo and facts. */
export const guide: GuideProfile = {
  photo: "/illustrations/guide-portrait.svg",
  intro: {
    en: "I'm a born-and-raised Uzbek guide who treats every tour like showing friends around my home. I guide in English, and together with my friends we also welcome travellers in Japanese.",
    ja: "私はウズベキスタン生まれ育ちのガイドです。すべてのツアーを、友人を我が家に案内するような気持ちでご案内します。英語でのご案内に加え、仲間とともに日本語でも旅人をお迎えしています。",
  },
  story: {
    en: [
      "I grew up between the turquoise domes of Samarkand and the mud-brick lanes of old Bukhara, listening to my grandfather's stories of caravans and Silk Road traders.",
      "After years of guiding travellers from every continent, I learned that the best trips aren't about ticking off monuments — they're about the tea you share, the bread you break, and the small streets where real life happens.",
      "I keep my groups small and my pace human. Whether you have one day in Samarkand or two weeks across the country, I'll shape the journey around you.",
    ],
    ja: [
      "私はサマルカンドのトルコ石色のドームと、古都ブハラの日干しレンガの路地のあいだで育ち、祖父が語るキャラバンやシルクロードの商人の物語を聞いて過ごしました。",
      "あらゆる大陸から訪れる旅人をご案内するなかで、最高の旅とは名所を巡ることではなく、分かち合うお茶、割って食べるパン、そして本当の暮らしがある小さな路地にあると学びました。",
      "少人数で、ゆったりとしたペースを大切にしています。サマルカンドでの一日でも、国中を巡る二週間でも、あなたに合わせて旅を形づくります。",
    ],
  },
  languages: {
    en: ["English (fluent)", "Japanese (with my team)", "Uzbek & Russian (native)"],
    ja: ["英語（流暢）", "日本語（チームと共に対応）", "ウズベク語・ロシア語（母語）"],
  },
  facts: [
    {
      label: { en: "Based in", ja: "拠点" },
      value: { en: "Samarkand", ja: "サマルカンド" },
    },
    {
      label: { en: "Guiding since", ja: "ガイド歴" },
      value: { en: "Placeholder — e.g. 2014", ja: "（仮）例：2014年〜" },
    },
    {
      label: { en: "Group size", ja: "グループ人数" },
      value: { en: "Private & small groups", ja: "プライベート・少人数" },
    },
    {
      label: { en: "Style", ja: "スタイル" },
      value: { en: "Unhurried & personal", ja: "ゆったり・パーソナル" },
    },
  ],
};

/** PLACEHOLDER testimonials — replace with real reviews (with permission). */
export const testimonials: Testimonial[] = [
  {
    name: "Placeholder Traveller",
    country: { en: "Japan", ja: "日本" },
    quote: {
      en: "He made Samarkand feel like home. We never felt rushed, and every meal felt like being invited to family.",
      ja: "彼のおかげでサマルカンドが我が家のように感じられました。急かされることなく、どの食事も家族に招かれたようでした。",
    },
  },
  {
    name: "Placeholder Traveller",
    country: { en: "United Kingdom", ja: "イギリス" },
    quote: {
      en: "The most knowledgeable and kind guide we've ever travelled with. The hidden corners of Bukhara were the highlight of our trip.",
      ja: "今まで出会った中で最も知識豊富で親切なガイドでした。ブハラの隠れた路地が旅のハイライトになりました。",
    },
  },
  {
    name: "Placeholder Traveller",
    country: { en: "Australia", ja: "オーストラリア" },
    quote: {
      en: "Booking was effortless and he answered all our questions before we even arrived. Khiva at sunset — unforgettable.",
      ja: "予約はとても簡単で、到着前にすべての質問に答えてくれました。夕暮れのヒヴァは忘れられません。",
    },
  },
];
