import { getCollection } from "astro:content";
import { site } from "../data/site";

export type Category = "poem" | "diary";

export interface Post {
  id: string;
  title: string;
  date: string;
  category: Category;
  categoryLabel: string;
  image: string;
  lines: string[];
}

export const CATEGORY_LABELS: Record<Category, string> = { poem: "詩", diary: "日記" };

/** 写真が指定されていない作品に使う空の写真。同じ写真が続かないよう作品ごとに割り当てる */
export const SKY_PHOTOS = [
  "/images/wp/142d7339bd2f.jpg",
  "/images/wp/3de96a28c213.jpg",
  "/images/wp/8fdd7f6b268c.jpg",
  "/images/wp/2c8bea97d6e5.jpg",
  "/images/wp/d22633c6e508.jpg",
  "/images/wp/f964bf03ec45.jpg",
  "/images/wp/e31d6c001c92.jpg",
  "/images/about-profile.jpg",
  "/images/wp/618c95d05a69.jpg",
  "/images/sky-bg.png",
  "/images/eyecatch-kokoni.jpg",
  "/images/wp/62f669b5f30f.jpg",
];

/** 文字入りの画像。詩の文字と重なって読みにくいので、背景には空の写真を使う */
const TEXT_IMAGES = new Set([
  "/images/wp/06f500ea8ff1.jpg",
  "/images/wp/70a793e20515.jpg",
  "/images/wp/0878e05f205c.jpg",
  "/images/wp/85b6ed948b82.jpg",
  "/images/wp/f00cba5226ce.jpg",
  "/images/wp/03b0e265fc5f.jpg",
  "/images/wp/2c469c470959.jpg",
  "/images/eyecatch-mainichi.jpg",
  "/images/eyecatch-ohayo.jpg",
  "/images/eyecatch-098.jpg",
  "/images/wp/b3f44a5812fe.jpg",
]);

const toDate = (d: Date) => d.toISOString().slice(0, 10);

async function load(name: "poems" | "diary", category: Category): Promise<Post[]> {
  const entries = await getCollection(name, (e) => !e.data.draft);
  return entries.map((e) => ({
    id: e.id,
    title: e.data.title,
    date: toDate(e.data.date),
    category,
    categoryLabel: CATEGORY_LABELS[category],
    image: e.data.image ?? "",
    lines: (e.body ?? "").replace(/\r\n/g, "\n").replace(/^\n+|\n+$/g, "").split("\n"),
  }));
}

const byDateDesc = (a: Post, b: Post) =>
  a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1;

/** 写真のない作品・直前と同じ写真の作品に、空の写真を順番に割り当てる */
function assignPhotos(posts: Post[]): Post[] {
  let k = 0;
  let prev = "";
  for (const post of posts) {
    if (!post.image || post.image === prev || TEXT_IMAGES.has(post.image)) {
      let photo = SKY_PHOTOS[k++ % SKY_PHOTOS.length];
      if (photo === prev) photo = SKY_PHOTOS[k++ % SKY_PHOTOS.length];
      post.image = photo;
    }
    prev = post.image;
  }
  return posts;
}

let cache: Promise<{ poems: Post[]; diary: Post[] }> | undefined;

function loadAll() {
  cache ??= (async () => ({
    poems: assignPhotos((await load("poems", "poem")).sort(byDateDesc)),
    diary: assignPhotos((await load("diary", "diary")).sort(byDateDesc)),
  }))();
  return cache;
}

export const getPoems = async () => (await loadAll()).poems;
export const getDiary = async () => (await loadAll()).diary;
export async function getPosts(): Promise<Post[]> {
  const { poems, diary } = await loadAll();
  return [...poems, ...diary].sort(byDateDesc);
}

export const postUrl = (post: Post) => `/posts/${post.id}.html`;

export function preview(post: Post, count = 2): string {
  return post.lines.filter((l) => l.trim()).slice(0, count).join("\n");
}

export function description(post: Post, limit = 100): string {
  const text = post.lines.filter((l) => l.trim()).join(" ");
  return text.length > limit ? `${text.slice(0, limit)}…` : text;
}

export function stanzas(post: Post): string[][] {
  const out: string[][] = [];
  let current: string[] = [];
  for (const line of post.lines) {
    if (line.trim()) current.push(line);
    else if (current.length) {
      out.push(current);
      current = [];
    }
  }
  if (current.length) out.push(current);
  return out;
}

/** 最初の連（長すぎる場合は先頭の数行） */
export function firstStanza(post: Post, max = 6): string[] {
  return (stanzas(post)[0] ?? []).slice(0, max);
}

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : new URL(path, site.url).toString();
