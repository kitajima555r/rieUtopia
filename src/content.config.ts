import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * 詩と日記は src/content/poems と src/content/diary の Markdown ファイル。
 * ファイル名（拡張子なし）がそのまま URL になる: /posts/{ファイル名}.html
 * 本文は 1行 = 詩の1行、空行 = 連の区切り。
 */
const schema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  image: z.string().optional().nullable(),
  draft: z.boolean().optional(),
});

export const collections = {
  poems: defineCollection({ loader: glob({ pattern: "**/*.md", base: "./src/content/poems" }), schema }),
  diary: defineCollection({ loader: glob({ pattern: "**/*.md", base: "./src/content/diary" }), schema }),
};
