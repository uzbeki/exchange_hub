import type { Destination } from "./types";

/**
 * The five regions the guide covers. Map coordinates are in the 0–100 space of the
 * stylised SVG map (components/illustrations/UzbekistanMap). Images are PLACEHOLDERS.
 */
export const destinations: Destination[] = [
  {
    slug: "samarkand",
    name: { en: "Samarkand", ja: "サマルカンド" },
    tagline: {
      en: "The turquoise heart of the Silk Road",
      ja: "シルクロードのトルコ石の心臓",
    },
    description: {
      en: [
        "Samarkand is the city that launched a thousand legends — Timur's capital, where the Registan's three madrasahs still stop travellers mid-step.",
        "We'll trace blue-tiled domes, the astronomer Ulugh Beg's observatory, and the quiet shrine-lined alleys of Shah-i-Zinda.",
      ],
      ja: [
        "サマルカンドは数えきれない伝説を生んだ街。ティムールの首都であり、レギスタン広場の三つのマドラサは今も旅人の足を止めます。",
        "青いタイルのドーム、天文学者ウルグベクの天文台、そして静かな霊廟が並ぶシャーヒズィンダの路地をたどります。",
      ],
    },
    highlights: {
      en: ["Registan Square", "Shah-i-Zinda necropolis", "Gur-e-Amir (Timur's tomb)", "Ulugh Beg Observatory", "Siab Bazaar"],
      ja: ["レギスタン広場", "シャーヒズィンダ廟群", "グーリ・アミール（ティムール廟）", "ウルグベク天文台", "シヨブバザール"],
    },
    bestTime: { en: "April–May & September–October", ja: "4〜5月・9〜10月" },
    image: "/illustrations/dest-samarkand.svg",
    map: { x: 54, y: 42 },
    accent: "#2563eb",
  },
  {
    slug: "bukhara",
    name: { en: "Bukhara", ja: "ブハラ" },
    tagline: {
      en: "A living museum of mud-brick and minarets",
      ja: "日干しレンガとミナレットの生きた博物館",
    },
    description: {
      en: [
        "Bukhara wears its 2,000 years lightly. Its old town is a maze of madrasahs, trading domes and tea houses where time slows to the pace of a backgammon game.",
        "We'll climb toward the Kalon Minaret that even Genghis Khan spared, and watch coppersmiths work as their grandfathers did.",
      ],
      ja: [
        "ブハラは2,000年の歴史を軽やかにまとう街。旧市街はマドラサ、交易ドーム、茶屋が入り組む迷路で、時間はバックギャモンのようにゆっくり流れます。",
        "チンギス・ハンさえ残したカラーン・ミナレットを仰ぎ、祖父の代と変わらぬ銅細工師の手仕事を眺めます。",
      ],
    },
    highlights: {
      en: ["Po-i-Kalon complex", "Lyabi-Hauz", "Ark Fortress", "Trading domes", "Chor Minor"],
      ja: ["ポイ・カラーン", "ラビハウズ", "アルク城", "交易ドーム", "チョル・ミノル"],
    },
    bestTime: { en: "April–May & September–October", ja: "4〜5月・9〜10月" },
    image: "/illustrations/dest-bukhara.svg",
    map: { x: 34, y: 40 },
    accent: "#0d9488",
  },
  {
    slug: "khiva",
    name: { en: "Khiva", ja: "ヒヴァ" },
    tagline: {
      en: "A desert citadel frozen in time",
      ja: "時が止まった砂漠の城塞都市",
    },
    description: {
      en: [
        "Step through the gates of Ichan-Kala and the modern world falls away. Khiva's walled inner town is so complete it feels like a film set carved from sand.",
        "At sunset the mud walls turn gold and the unfinished Kalta Minor glows — one of the most photogenic moments in all of Central Asia.",
      ],
      ja: [
        "イチャン・カラの門をくぐると、現代が消え去ります。城壁に囲まれたヒヴァの内城はあまりに完璧で、砂から彫り出された映画のセットのようです。",
        "夕暮れには土壁が黄金に染まり、未完のカルタ・ミノルが輝きます。中央アジア随一の絶景の瞬間です。",
      ],
    },
    highlights: {
      en: ["Ichan-Kala walled city", "Kalta Minor minaret", "Tash Hauli Palace", "Juma Mosque", "City walls at sunset"],
      ja: ["イチャン・カラ城壁都市", "カルタ・ミノル", "タシュ・ハウリ宮殿", "ジュマ・モスク", "夕暮れの城壁"],
    },
    bestTime: { en: "April & October (mild desert weather)", ja: "4月・10月（砂漠が穏やかな時期）" },
    image: "/illustrations/dest-khiva.svg",
    map: { x: 18, y: 26 },
    accent: "#d97706",
  },
  {
    slug: "tashkent",
    name: { en: "Tashkent", ja: "タシケント" },
    tagline: {
      en: "Where Soviet grandeur meets chaikhana calm",
      ja: "ソ連の壮麗さとチャイハナの静けさが出会う街",
    },
    description: {
      en: [
        "Most journeys begin here. Tashkent is leafy and modern, with marble metro stations that are art galleries in disguise and bazaars heaped with spices and bread.",
        "We'll balance the buzz of Chorsu Bazaar with the calm of the old town and a plate of the city's famous plov.",
      ],
      ja: [
        "多くの旅はここから始まります。緑豊かで近代的なタシケントには、美術館のような大理石の地下鉄駅と、香辛料やパンが山積みのバザールがあります。",
        "チョルスーバザールの活気と旧市街の静けさ、そして名物プロフを楽しみます。",
      ],
    },
    highlights: {
      en: ["Chorsu Bazaar", "Metro art stations", "Khast Imam complex", "Old town & plov centre", "Amir Timur Square"],
      ja: ["チョルスーバザール", "アートな地下鉄駅", "ハズラティ・イマーム広場", "旧市街・プロフセンター", "アミール・ティムール広場"],
    },
    bestTime: { en: "Year-round; loveliest in spring & autumn", ja: "通年（春と秋が特に快適）" },
    image: "/illustrations/dest-tashkent.svg",
    map: { x: 72, y: 22 },
    accent: "#7c3aed",
  },
  {
    slug: "navoiy",
    name: { en: "Navoiy", ja: "ナヴォイ" },
    tagline: {
      en: "Desert horizons and Silk Road caravanserais",
      ja: "砂漠の地平線とシルクロードの隊商宿",
    },
    description: {
      en: [
        "Between the great cities lies the Kyzylkum desert and the Navoiy region — wide horizons, ancient caravanserais like Rabati Malik, and the petroglyphs of Sarmishsay.",
        "It's where we slow right down: a yurt camp by Aydarkul lake, a night under more stars than you've ever seen.",
      ],
      ja: [
        "大都市のあいだにはキジルクム砂漠とナヴォイ地方が広がります。ラバティ・マリクのような古い隊商宿、サルミシュサイの岩絵、そして果てしない地平線。",
        "ここでは思いきりペースを落とします。アイダルクル湖畔のユルトキャンプで、見たこともないほどの星空の下で一夜を。",
      ],
    },
    highlights: {
      en: ["Aydarkul Lake yurt stay", "Rabati Malik caravanserai", "Sarmishsay petroglyphs", "Kyzylkum desert", "Nurata mountains"],
      ja: ["アイダルクル湖のユルト泊", "ラバティ・マリク隊商宿", "サルミシュサイ岩絵", "キジルクム砂漠", "ヌラタ山脈"],
    },
    bestTime: { en: "April–May & September–October", ja: "4〜5月・9〜10月" },
    image: "/illustrations/dest-navoiy.svg",
    map: { x: 44, y: 34 },
    accent: "#dc2626",
  },
];

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}
