import type { Tour } from "./types";

/** PLACEHOLDER itineraries & prices — realistic starting points to edit later. */
export const tours: Tour[] = [
  {
    slug: "golden-triangle",
    name: { en: "The Golden Triangle", ja: "黄金の三角形" },
    summary: {
      en: "The classic Uzbekistan: Samarkand, Bukhara and Khiva, woven together at a human pace.",
      ja: "王道のウズベキスタン。サマルカンド、ブハラ、ヒヴァを、ゆったりとしたペースで巡ります。",
    },
    durationDays: 8,
    priceFrom: 980,
    regions: ["tashkent", "samarkand", "bukhara", "khiva"],
    image: "/illustrations/tour-golden-triangle.svg",
    featured: true,
    highlights: {
      en: ["All three great Silk Road cities", "High-speed train to Samarkand", "Sunset on Khiva's walls", "Family-run tea houses"],
      ja: ["三大シルクロード都市すべて", "サマルカンドへの高速鉄道", "ヒヴァの城壁に沈む夕日", "家族経営の茶屋"],
    },
    includes: {
      en: ["Private guiding (EN/JA)", "All intercity transport", "Hand-picked boutique stays", "Daily breakfast", "Entry tickets"],
      ja: ["プライベートガイド（英/日）", "都市間の移動すべて", "厳選したブティックホテル", "毎日の朝食", "入場料"],
    },
    itinerary: [
      { title: { en: "Tashkent welcome", ja: "タシケント到着" }, description: { en: "Arrival, old town, metro art and your first plov.", ja: "到着、旧市街、アートな地下鉄、初めてのプロフ。" } },
      { title: { en: "Train to Samarkand", ja: "サマルカンドへ列車で" }, description: { en: "High-speed rail, then the Registan as the lights come on.", ja: "高速鉄道で移動し、ライトアップされたレギスタンへ。" } },
      { title: { en: "Samarkand in depth", ja: "サマルカンド満喫" }, description: { en: "Shah-i-Zinda, Gur-e-Amir, Ulugh Beg and the bazaar.", ja: "シャーヒズィンダ、グーリ・アミール、ウルグベク、バザール。" } },
      { title: { en: "On to Bukhara", ja: "ブハラへ" }, description: { en: "Scenic drive, evening by the Lyabi-Hauz pool.", ja: "景色を楽しむドライブ、夕暮れのラビハウズ。" } },
      { title: { en: "Bukhara's old town", ja: "ブハラ旧市街" }, description: { en: "Po-i-Kalon, trading domes, artisans and rooftop tea.", ja: "ポイ・カラーン、交易ドーム、職人、屋上のお茶。" } },
      { title: { en: "Desert crossing to Khiva", ja: "砂漠を越えてヒヴァへ" }, description: { en: "Kyzylkum desert and the Amu Darya river to Khiva.", ja: "キジルクム砂漠とアムダリヤ川を越えてヒヴァへ。" } },
      { title: { en: "Khiva walled city", ja: "ヒヴァ城壁都市" }, description: { en: "Ichan-Kala by day, golden walls at sunset.", ja: "昼のイチャン・カラ、夕日に輝く城壁。" } },
      { title: { en: "Farewell", ja: "お別れ" }, description: { en: "Flight back to Tashkent or onward — and a proper goodbye.", ja: "タシケントへの帰路、または次の旅へ。心からのお見送り。" } },
    ],
  },
  {
    slug: "samarkand-day",
    name: { en: "Samarkand in a Day", ja: "サマルカンド1日" },
    summary: {
      en: "Short on time? A perfectly paced day through Samarkand's greatest hits and quiet corners.",
      ja: "時間が限られていても大丈夫。サマルカンドの名所と静かな路地を、ちょうどよいペースで巡る一日。",
    },
    durationDays: 1,
    priceFrom: 90,
    regions: ["samarkand"],
    image: "/illustrations/tour-samarkand-day.svg",
    featured: true,
    highlights: {
      en: ["Registan without the rush", "Shah-i-Zinda's blue alley", "Local lunch", "Bazaar tasting"],
      ja: ["混雑を避けたレギスタン", "シャーヒズィンダの青い路地", "地元のランチ", "バザールの食べ歩き"],
    },
    includes: {
      en: ["Private full-day guiding", "Entry tickets", "Local lunch", "Hotel pick-up"],
      ja: ["終日プライベートガイド", "入場料", "地元のランチ", "ホテル送迎"],
    },
    itinerary: [
      { title: { en: "Morning: Registan & Bibi-Khanym", ja: "午前：レギスタンとビビハニム" }, description: { en: "Start early to have the square almost to ourselves.", ja: "早朝出発で広場をほぼ独り占め。" } },
      { title: { en: "Midday: Siab Bazaar & lunch", ja: "昼：シヨブバザールと昼食" }, description: { en: "Bread, dried fruit, and the city's best plov.", ja: "パン、ドライフルーツ、街一番のプロフ。" } },
      { title: { en: "Afternoon: Shah-i-Zinda & Gur-e-Amir", ja: "午後：シャーヒズィンダとグーリ・アミール" }, description: { en: "Tilework up close, then Timur's tomb at golden hour.", ja: "間近で見るタイル細工、黄金の時間のティムール廟。" } },
    ],
  },
  {
    slug: "tashkent-navoiy-desert",
    name: { en: "Tashkent & the Navoiy Desert", ja: "タシケントとナヴォイ砂漠" },
    summary: {
      en: "City contrasts and desert silence: Tashkent's buzz, then a yurt night under the stars by Aydarkul.",
      ja: "都市と砂漠の対比。タシケントの活気から、アイダルクル湖畔の星空の下でのユルト泊へ。",
    },
    durationDays: 4,
    priceFrom: 520,
    regions: ["tashkent", "navoiy"],
    image: "/illustrations/tour-navoiy-desert.svg",
    highlights: {
      en: ["Chorsu Bazaar & metro art", "Aydarkul lake yurt camp", "Camel ride at dusk", "Nurata caravanserai"],
      ja: ["チョルスーバザールと地下鉄アート", "アイダルクル湖のユルトキャンプ", "夕暮れのラクダ乗り", "ヌラタの隊商宿"],
    },
    includes: {
      en: ["Private guiding (EN/JA)", "4x4 desert transport", "Yurt camp full board", "City hotel", "All entries"],
      ja: ["プライベートガイド（英/日）", "4WDでの砂漠移動", "ユルトキャンプ全食事付き", "市内ホテル", "入場料すべて"],
    },
    itinerary: [
      { title: { en: "Tashkent discovery", ja: "タシケント探訪" }, description: { en: "Old town, Khast Imam, Chorsu and the metro galleries.", ja: "旧市街、ハズラティ・イマーム、チョルスー、地下鉄ギャラリー。" } },
      { title: { en: "Into the Kyzylkum", ja: "キジルクム砂漠へ" }, description: { en: "Drive to Nurata, ancient fortress and sacred spring.", ja: "ヌラタへ。古城と聖なる泉を訪ねます。" } },
      { title: { en: "Aydarkul & yurt night", ja: "アイダルクルとユルト泊" }, description: { en: "Lake swim, camel ride, fireside dinner and a sky full of stars.", ja: "湖で泳ぎ、ラクダに乗り、焚き火の夕食、満天の星空。" } },
      { title: { en: "Return to Tashkent", ja: "タシケントへ戻る" }, description: { en: "Slow morning in the desert, then back to the capital.", ja: "砂漠でゆっくり過ごし、首都へ戻ります。" } },
    ],
  },
];

export function getTour(slug: string) {
  return tours.find((t) => t.slug === slug);
}

export const featuredTours = tours.filter((t) => t.featured);
