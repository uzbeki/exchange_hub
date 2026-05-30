import type { TalkNode } from "../types";

/**
 * The "Talk to the Guide" conversation tree.
 *
 * Each node is one recorded answer. `patterns` feed the fuzzy matcher (lib/talk/match)
 * for spoken/typed questions; `label` is the tappable suggestion; `followUps` decide
 * which suggestions appear next, so the conversation branches naturally.
 *
 * Videos are PLACEHOLDERS: record one clip per node and drop it at the `video.src`
 * path (see docs/video-production-guide.md for scripts + the naming convention).
 * Until then the player shows the poster + transcript, so everything still works.
 */

export const WELCOME_ID = "welcome";
export const FALLBACK_ID = "fallback";

function vid(id: string) {
  return { src: `/videos/${id}.mp4`, poster: `/videos/posters/${id}.jpg` };
}

export const talkNodes: TalkNode[] = [
  {
    id: WELCOME_ID,
    topic: "about",
    label: { en: "Start over", ja: "最初から" },
    patterns: { en: ["hello", "hi", "start", "salom"], ja: ["こんにちは", "はじめ", "サロム"] },
    answer: {
      en: "Salom, and welcome! I'm so glad you're thinking about Uzbekistan. Ask me anything — about the places, the tours, or me. Tap a question below, or press the mic and just talk to me.",
      ja: "サロム、ようこそ！ウズベキスタンを考えてくださって嬉しいです。観光地のこと、ツアーのこと、私自身のこと、何でも聞いてください。下の質問をタップするか、マイクを押して話しかけてください。",
    },
    video: vid("welcome"),
    followUps: ["who-are-you", "where-can-you-take-me", "which-tour", "best-time", "how-book"],
  },
  {
    id: FALLBACK_ID,
    topic: "about",
    label: { en: "Ask something else", ja: "別の質問をする" },
    patterns: { en: [], ja: [] },
    answer: {
      en: "I haven't recorded an answer to that one yet — but I'd love to help. Try one of the questions below, or send me a message and I'll reply to you personally.",
      ja: "その質問への回答はまだ用意できていません。でも、ぜひお手伝いさせてください。下の質問を試すか、メッセージをいただければ私から直接お返事します。",
    },
    video: vid("fallback"),
    followUps: ["who-are-you", "where-can-you-take-me", "which-tour", "how-book", "contact"],
  },

  // ---------------------------------------------------------------- ABOUT
  {
    id: "who-are-you",
    topic: "about",
    label: { en: "Who are you?", ja: "あなたは誰です?" },
    patterns: {
      en: ["who are you", "tell me about yourself", "your name", "about you", "introduce yourself"],
      ja: ["あなたは誰", "自己紹介", "お名前", "あなたについて"],
    },
    answer: {
      en: "I'm a local guide, born and raised here in Uzbekistan. I've spent years showing travellers around my country, and I treat every tour like welcoming a friend into my home.",
      ja: "私はウズベキスタン生まれ育ちの地元ガイドです。長年にわたり旅人を国中ご案内してきました。すべてのツアーを、友人を我が家に迎えるような気持ちで大切にしています。",
    },
    video: vid("who-are-you"),
    followUps: ["why-you", "languages", "where-can-you-take-me"],
  },
  {
    id: "why-you",
    topic: "about",
    label: { en: "Why travel with you?", ja: "なぜあなたと旅を?" },
    patterns: {
      en: ["why you", "why travel with you", "what makes you different", "why choose you", "what's special"],
      ja: ["なぜあなた", "他と何が違う", "あなたを選ぶ理由", "特別な点"],
    },
    answer: {
      en: "I keep groups small and the pace human. I don't just recite dates — I bring you to the tea houses, the artisans and the quiet streets where real life happens. Your trip is shaped around you, not a fixed script.",
      ja: "少人数で、ゆったりとしたペースを大切にしています。年号を並べるのではなく、茶屋や職人、本当の暮らしがある静かな路地へご案内します。決まった行程ではなく、あなたに合わせた旅です。",
    },
    video: vid("why-you"),
    followUps: ["which-tour", "customise", "languages"],
  },
  {
    id: "languages",
    topic: "about",
    label: { en: "What languages do you speak?", ja: "何語を話せますか?" },
    patterns: {
      en: ["languages", "what language", "speak english", "do you speak japanese", "english japanese"],
      ja: ["何語", "言語", "英語", "日本語", "話せます"],
    },
    answer: {
      en: "I guide in fluent English, and Uzbek and Russian are my native languages. Together with my trusted friends, we also welcome travellers in Japanese — so you can explore comfortably in your own language.",
      ja: "私は流暢な英語でご案内し、ウズベク語とロシア語は母語です。信頼する仲間とともに日本語でも旅人をお迎えしますので、母国語で安心して旅を楽しめます。",
    },
    video: vid("languages"),
    followUps: ["japanese", "who-are-you", "which-tour"],
  },
  {
    id: "japanese",
    topic: "about",
    label: { en: "Can you guide in Japanese?", ja: "日本語でご案内できますか?" },
    patterns: {
      en: ["japanese", "in japanese", "japanese guide", "japanese speaking"],
      ja: ["日本語", "日本語ガイド", "日本語で案内", "日本語対応"],
    },
    answer: {
      en: "Yes! While I guide in English myself, my team includes friends who guide in Japanese. Just let me know your preferred language when you book and we'll arrange the right guide for you.",
      ja: "はい！私自身は英語でご案内しますが、チームには日本語でご案内する仲間がいます。ご予約の際に希望の言語をお知らせいただければ、最適なガイドを手配します。",
    },
    video: vid("japanese"),
    followUps: ["how-book", "which-tour", "contact"],
  },

  // ---------------------------------------------------------------- PLACES
  {
    id: "where-can-you-take-me",
    topic: "places",
    label: { en: "Where can you take me?", ja: "どこへ案内できますか?" },
    patterns: {
      en: ["where can you take me", "what places", "which cities", "where do you guide", "destinations", "regions"],
      ja: ["どこへ", "どの都市", "観光地", "場所", "地域", "案内できる"],
    },
    answer: {
      en: "All across Uzbekistan: Samarkand with its turquoise domes, ancient Bukhara, the walled desert city of Khiva, lively Tashkent, and the Navoiy desert with its yurt camps and starry skies.",
      ja: "ウズベキスタン全土へ。トルコ石のドームのサマルカンド、古都ブハラ、城壁の砂漠都市ヒヴァ、活気あるタシケント、そしてユルトと星空のナヴォイ砂漠へご案内します。",
    },
    video: vid("where-can-you-take-me"),
    followUps: ["samarkand", "bukhara", "khiva", "desert"],
  },
  {
    id: "samarkand",
    topic: "places",
    label: { en: "Tell me about Samarkand", ja: "サマルカンドについて" },
    patterns: {
      en: ["samarkand", "registan", "timur", "blue domes"],
      ja: ["サマルカンド", "レギスタン", "ティムール", "青いドーム"],
    },
    answer: {
      en: "Samarkand is the jewel of the Silk Road — Timur's capital, where the three madrasahs of the Registan still take your breath away. We'll also visit Shah-i-Zinda's blue alley and the great astronomer Ulugh Beg's observatory.",
      ja: "サマルカンドはシルクロードの宝石。ティムールの首都で、レギスタンの三つのマドラサは今も息をのむ美しさです。シャーヒズィンダの青い路地や、天文学者ウルグベクの天文台も訪れます。",
    },
    video: vid("samarkand"),
    followUps: ["bukhara", "which-tour", "best-time"],
  },
  {
    id: "bukhara",
    topic: "places",
    label: { en: "Tell me about Bukhara", ja: "ブハラについて" },
    patterns: {
      en: ["bukhara", "kalon minaret", "old town", "trading domes"],
      ja: ["ブハラ", "カラーン", "旧市街", "交易ドーム"],
    },
    answer: {
      en: "Bukhara is a living museum — 2,000 years of madrasahs, trading domes and tea houses. We'll stand beneath the Kalon Minaret that even Genghis Khan refused to destroy, and watch coppersmiths working as their ancestors did.",
      ja: "ブハラは生きた博物館。2,000年のマドラサ、交易ドーム、茶屋が息づきます。チンギス・ハンさえ壊さなかったカラーン・ミナレットを仰ぎ、祖先と変わらぬ銅細工師の手仕事を眺めます。",
    },
    video: vid("bukhara"),
    followUps: ["khiva", "samarkand", "which-tour"],
  },
  {
    id: "khiva",
    topic: "places",
    label: { en: "Tell me about Khiva", ja: "ヒヴァについて" },
    patterns: {
      en: ["khiva", "ichan kala", "walled city", "desert city"],
      ja: ["ヒヴァ", "イチャンカラ", "城壁", "砂漠都市"],
    },
    answer: {
      en: "Khiva feels frozen in time. Inside the walls of Ichan-Kala, the modern world disappears. At sunset the mud-brick walls glow gold — it's one of the most magical moments in all of Central Asia.",
      ja: "ヒヴァは時が止まったような街。イチャン・カラの城壁の中では現代が消え去ります。夕暮れには日干しレンガの壁が黄金に輝き、中央アジア随一の魔法のような瞬間が訪れます。",
    },
    video: vid("khiva"),
    followUps: ["desert", "which-tour", "best-time"],
  },
  {
    id: "desert",
    topic: "places",
    label: { en: "Can we visit the desert?", ja: "砂漠へ行けますか?" },
    patterns: {
      en: ["desert", "yurt", "aydarkul", "camel", "stars", "navoiy", "kyzylkum"],
      ja: ["砂漠", "ユルト", "アイダルクル", "ラクダ", "星", "ナヴォイ"],
    },
    answer: {
      en: "Absolutely. In the Navoiy region we can stay in a yurt camp by Aydarkul lake, ride a camel at dusk, and sleep under more stars than you've ever seen. It's the perfect slow contrast to the cities.",
      ja: "もちろんです。ナヴォイ地方ではアイダルクル湖畔のユルトに泊まり、夕暮れにラクダに乗り、見たこともないほどの星空の下で眠れます。都市とは対照的な、ゆったりした時間です。",
    },
    video: vid("desert"),
    followUps: ["which-tour", "best-time", "how-book"],
  },

  // ---------------------------------------------------------------- TOURS
  {
    id: "which-tour",
    topic: "tours",
    label: { en: "Which tour do you recommend?", ja: "おすすめのツアーは?" },
    patterns: {
      en: ["which tour", "recommend a tour", "best tour", "what tours", "itinerary", "popular tour"],
      ja: ["どのツアー", "おすすめツアー", "ツアー", "行程", "人気"],
    },
    answer: {
      en: "If it's your first time, the 8-day Golden Triangle — Samarkand, Bukhara and Khiva — is the perfect introduction. Short on time? I also offer a single day in Samarkand, or a desert escape to Navoiy. And anything can be tailored to you.",
      ja: "初めてなら、8日間の「黄金の三角形」――サマルカンド、ブハラ、ヒヴァ――が最適な入門です。時間が限られている方にはサマルカンド1日や、ナヴォイ砂漠への小旅行も。すべてあなたに合わせて調整できます。",
    },
    video: vid("which-tour"),
    followUps: ["how-long", "customise", "price"],
  },
  {
    id: "how-long",
    topic: "tours",
    label: { en: "How many days do I need?", ja: "何日必要ですか?" },
    patterns: {
      en: ["how many days", "how long", "duration", "how much time", "length of trip"],
      ja: ["何日", "日数", "期間", "どのくらいの時間"],
    },
    answer: {
      en: "Even one day in Samarkand is worth it. To see the three Silk Road cities without rushing, I'd suggest a week or so. Two weeks lets us add the desert and slow right down. Tell me your dates and I'll make them count.",
      ja: "サマルカンド1日でも価値があります。三つのシルクロード都市を急がず巡るなら1週間ほど。2週間あれば砂漠を加え、思いきりゆっくりできます。日程を教えていただければ、最大限に活かします。",
    },
    video: vid("how-long"),
    followUps: ["which-tour", "customise", "price"],
  },
  {
    id: "customise",
    topic: "tours",
    label: { en: "Can you customise a tour?", ja: "ツアーをカスタマイズできますか?" },
    patterns: {
      en: ["customise", "customize", "tailor", "private tour", "change itinerary", "personalise", "flexible"],
      ja: ["カスタマイズ", "オーダーメイド", "プライベート", "行程変更", "アレンジ", "柔軟"],
    },
    answer: {
      en: "That's my favourite kind of trip. Every tour I run is private and flexible — tell me what you love, your pace and your dates, and I'll build the journey around you. Nothing is fixed in stone.",
      ja: "それが一番好きな旅です。私のツアーはすべてプライベートで柔軟。好きなこと、ペース、日程を教えていただければ、あなたに合わせて旅を組み立てます。固定された行程はありません。",
    },
    video: vid("customise"),
    followUps: ["how-book", "price", "groups"],
  },
  {
    id: "groups",
    topic: "tours",
    label: { en: "Do you take families or solo travellers?", ja: "家族や一人旅でも?" },
    patterns: {
      en: ["family", "families", "solo", "alone", "couple", "group size", "children", "kids"],
      ja: ["家族", "一人旅", "ソロ", "カップル", "人数", "子供"],
    },
    answer: {
      en: "Everyone's welcome — solo travellers, couples, families with children, and small groups of friends. I adapt the pace and the stories to whoever is with me. Children especially love the bazaars and the camels!",
      ja: "どなたも歓迎です――一人旅、カップル、お子様連れのご家族、友人同士の少人数グループ。同行される方に合わせてペースもお話も変えます。お子様はバザールやラクダが大好きですよ！",
    },
    video: vid("groups"),
    followUps: ["customise", "how-book", "best-time"],
  },

  // ---------------------------------------------------------------- PRACTICAL
  {
    id: "best-time",
    topic: "practical",
    label: { en: "When's the best time to visit?", ja: "ベストシーズンは?" },
    patterns: {
      en: ["best time", "when to visit", "weather", "season", "what month", "climate", "hot"],
      ja: ["ベストシーズン", "いつ", "天気", "季節", "何月", "気候"],
    },
    answer: {
      en: "Spring (April–May) and autumn (September–October) are the sweet spots — warm days, cool evenings and gardens in bloom or harvest. Summer is hot but quiet; winter is crisp and beautifully uncrowded.",
      ja: "春（4〜5月）と秋（9〜10月）がベストです――暖かい日中、涼しい夜、花咲く庭や収穫の季節。夏は暑いですが静かで、冬は澄んだ空気で人が少なく美しいです。",
    },
    video: vid("best-time"),
    followUps: ["safety", "visa", "which-tour"],
  },
  {
    id: "safety",
    topic: "practical",
    label: { en: "Is Uzbekistan safe?", ja: "ウズベキスタンは安全?" },
    patterns: {
      en: ["safe", "safety", "is it dangerous", "secure", "crime"],
      ja: ["安全", "危険", "治安"],
    },
    answer: {
      en: "Uzbekistan is one of the safest and most hospitable countries you can travel in. People are warm and curious, streets are calm, and with me by your side you can simply relax and enjoy.",
      ja: "ウズベキスタンは最も安全でもてなしの心にあふれた国のひとつです。人々は温かく好奇心旺盛で、街は穏やか。私がそばにいれば、ただ安心して楽しんでいただけます。",
    },
    video: vid("safety"),
    followUps: ["food", "money", "visa"],
  },
  {
    id: "visa",
    topic: "practical",
    label: { en: "Do I need a visa?", ja: "ビザは必要ですか?" },
    patterns: {
      en: ["visa", "do i need a visa", "entry", "passport", "documents"],
      ja: ["ビザ", "査証", "入国", "パスポート", "書類"],
    },
    answer: {
      en: "Many nationalities — including Japan and most of Europe — enjoy visa-free entry, and others can use a quick e-visa. Tell me your passport and I'll point you to exactly what you need. (Please double-check official sources too.)",
      ja: "日本やヨーロッパの多くを含む多くの国籍はビザ不要で入国でき、その他の方も簡単な電子ビザを利用できます。お持ちのパスポートを教えていただければ、必要な手続きをご案内します。（公式情報も併せてご確認ください。）",
    },
    video: vid("visa"),
    followUps: ["money", "food", "getting-around"],
  },
  {
    id: "food",
    topic: "practical",
    label: { en: "What's the food like?", ja: "食事はどんな感じ?" },
    patterns: {
      en: ["food", "eat", "plov", "vegetarian", "halal", "dietary", "cuisine", "meals"],
      ja: ["食事", "料理", "プロフ", "ベジタリアン", "ハラル", "食べ物"],
    },
    answer: {
      en: "Uzbek food is hearty and delicious — fragrant plov, fresh bread from clay ovens, grilled kebabs, and endless sweet melons and tea. Vegetarian and other dietary needs are no problem; just tell me and I'll arrange it.",
      ja: "ウズベキスタンの料理は素朴で美味しいです――香り高いプロフ、土窯で焼くパン、串焼きケバブ、甘いメロンとお茶。ベジタリアンなどの食事制限も問題ありません。お知らせいただければ手配します。",
    },
    video: vid("food"),
    followUps: ["money", "getting-around", "best-time"],
  },
  {
    id: "money",
    topic: "practical",
    label: { en: "Cash or card?", ja: "現金?カード?" },
    patterns: {
      en: ["money", "cash", "card", "atm", "currency", "payment", "credit card", "dollars"],
      ja: ["お金", "現金", "カード", "両替", "通貨", "支払い", "ドル"],
    },
    answer: {
      en: "Carry some US dollars or euros to exchange, plus a card for ATMs in the cities. Cash is still king in bazaars and small tea houses. I'll always help you find a good exchange rate and the nearest ATM.",
      ja: "両替用に米ドルかユーロを少し、そして都市のATM用にカードをお持ちください。バザールや小さな茶屋では現金が主役です。良い両替レートや最寄りのATMはいつでもお手伝いします。",
    },
    video: vid("money"),
    followUps: ["getting-around", "safety", "how-book"],
  },
  {
    id: "getting-around",
    topic: "practical",
    label: { en: "How do we travel between cities?", ja: "都市間はどう移動?" },
    patterns: {
      en: ["travel between cities", "transport", "train", "how do we get around", "driving", "flights"],
      ja: ["都市間", "移動", "交通", "列車", "電車", "車", "飛行機"],
    },
    answer: {
      en: "Between the big cities we ride Uzbekistan's smooth high-speed trains, and I arrange a private car with a driver for the rest. You never have to worry about logistics — that's my job.",
      ja: "大都市間はウズベキスタンの快適な高速鉄道を利用し、それ以外は運転手付きの専用車を手配します。移動の手配は一切心配いりません――それが私の仕事です。",
    },
    video: vid("getting-around"),
    followUps: ["which-tour", "how-book", "money"],
  },

  // ---------------------------------------------------------------- BOOKING
  {
    id: "how-book",
    topic: "booking",
    label: { en: "How do I book?", ja: "予約はどうすれば?" },
    patterns: {
      en: ["how do i book", "book", "reserve", "booking", "how to reserve", "arrange a tour"],
      ja: ["予約", "申し込み", "どうやって予約", "手配"],
    },
    answer: {
      en: "It's easy: send me a message with your dates and what you'd love to see, and I'll reply personally — usually within a day — to confirm the details. No payment is needed to start the conversation.",
      ja: "簡単です。日程と見たいものをメッセージで送ってください。通常1日以内に私から直接お返事し、詳細を確認します。会話を始めるのにお支払いは不要です。",
    },
    video: vid("how-book"),
    followUps: ["price", "deposit", "contact"],
  },
  {
    id: "price",
    topic: "booking",
    label: { en: "How much does it cost?", ja: "料金はいくら?" },
    patterns: {
      en: ["price", "cost", "how much", "expensive", "budget", "rates", "fee"],
      ja: ["料金", "値段", "いくら", "費用", "予算", "価格"],
    },
    answer: {
      en: "Prices depend on your dates, group size and the comfort level you'd like. A guided day in Samarkand starts low, and multi-day journeys are quoted per person. Tell me what you have in mind and I'll send a clear, honest price.",
      ja: "料金は日程、人数、ご希望の快適さによって変わります。サマルカンドのガイド付き1日は手頃な料金から、複数日の旅はお一人様あたりでご案内します。ご希望をお聞かせいただければ、明確で正直な料金をお送りします。",
    },
    video: vid("price"),
    followUps: ["deposit", "how-book", "customise"],
  },
  {
    id: "deposit",
    topic: "booking",
    label: { en: "Do I pay a deposit?", ja: "前金は必要?" },
    patterns: {
      en: ["deposit", "pay in advance", "payment terms", "upfront", "prepay"],
      ja: ["前金", "デポジット", "前払い", "支払い条件"],
    },
    answer: {
      en: "Usually a small deposit confirms your dates, with the balance paid when we meet. I'll always lay out the terms clearly in writing before you commit to anything — no surprises.",
      ja: "通常は少額の前金で日程を確定し、残金はお会いした際にお支払いいただきます。ご予約前に必ず条件を書面で明確にお伝えします――驚きはありません。",
    },
    video: vid("deposit"),
    followUps: ["how-book", "contact", "price"],
  },
  {
    id: "contact",
    topic: "booking",
    label: { en: "How can I contact you?", ja: "どう連絡すれば?" },
    patterns: {
      en: ["contact", "reach you", "email", "whatsapp", "telegram", "phone", "get in touch", "message you"],
      ja: ["連絡", "問い合わせ", "メール", "ワッツアップ", "テレグラム", "電話"],
    },
    answer: {
      en: "The easiest way is the contact form on this site — it reaches me directly and I reply by email. You can also message me on WhatsApp or Telegram. I genuinely love hearing from travellers, so don't be shy!",
      ja: "一番簡単なのはこのサイトのお問い合わせフォームです――私に直接届き、メールでお返事します。WhatsAppやTelegramでもご連絡いただけます。旅人からのご連絡は本当に嬉しいので、お気軽にどうぞ！",
    },
    video: vid("contact"),
    followUps: ["how-book", "which-tour", "languages"],
  },
];

export const talkNodeMap: Record<string, TalkNode> = Object.fromEntries(
  talkNodes.map((n) => [n.id, n]),
);

export function getTalkNode(id: string): TalkNode | undefined {
  return talkNodeMap[id];
}
