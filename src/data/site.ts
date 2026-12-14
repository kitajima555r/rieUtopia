/**
 * サイトの文言・リンクはここだけ編集すれば更新できます。
 * （詩・日記は src/content/ の Markdown か /admin の編集画面から。noteの記事は note のRSSから自動で入ります）
 */
export const site = {
  name: "Rie-Utopia",
  url: "https://rie-utopia.com",
  penName: "空色りえ",
  /** ロゴ・faviconを差し替えたら +1。ブラウザの古いキャッシュを確実に更新させる */
  assetVersion: 3,
  role: "詩人 / エッセイスト",
  description:
    "青空の下で綴る詩のポートフォリオ。双極性障害とともに生きながら、空の色を言葉にする詩人 空色りえ（rie-Utopia）の作品集。",

  /** トップの見出し下に出るキャッチコピー（1要素=1行） */
  tagline: ["空の色を言葉にする。", "生きた証を書きとめていく。"],

  /** トップの一番上に全面で敷く空の写真 */
  heroImage: "/images/wp/8fdd7f6b268c.jpg",

  about: {
    /** トップのプロフィール欄に出る短い紹介 */
    lead: "詩を書きためながら育ち、今もノートとペンは必ず持ち歩いています。空の色、日々の気配、生きることの重さとやわらかさを、短い行の詩にしています。",
    /** プロフィールページの本文（1要素 = 1段落） */
    paragraphs: [
      "小学生のころから、自分の力でホームページを作っていました。それが、この Rie-Utopia（当時は「りえユートピア」）の原型です。",
      "詩を書きためながら育ち、今もノートとペンは必ず持ち歩いています。空の色、日々の気配、生きることの重さとやわらかさを、短い行の詩にしています。",
      "青が好き。魔法やファンタジーが好き。",
    ],
    note: "元統合失調症。寛解して結婚、出産。現在は双極性障害Ⅱ型とともに、言葉を書き続けています。",
  },

  /** トップの引用。sourceTitle を含むタイトルの詩へリンクします */
  quote: {
    lines: ["ここまで", "よくがんばったね。"],
    /** 引用の背景に使う空の写真 */
    image: "/images/wp/3de96a28c213.jpg",
    sourceTitle: "よくここまでがんばったね",
  },

  links: {
    instagram: { label: "Instagram", handle: "@rieutopia", url: "https://www.instagram.com/rieutopia/" },
    x: { label: "X", handle: "@rieUtopia", url: "https://x.com/rieutopia" },
    note: { label: "note", handle: "空色りえ", url: "https://note.com/riesorairo_" },
  },
} as const;

export const nav = [
  { label: "詩", href: "/poems", key: "poems" },
  { label: "日記", href: "/diary", key: "diary" },
  { label: "プロフィール", href: "/profile", key: "profile" },
] as const;

export type NavKey = (typeof nav)[number]["key"];
