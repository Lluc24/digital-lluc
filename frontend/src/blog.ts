import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { newestFirst, type PostMeta, postFrontMatterSchema } from "./blog-post";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const MARKDOWN_EXTENSION = ".md";

function readPostFile(slug: string): { meta: PostMeta; markdown: string } {
  const { data, content } = matter(
    fs.readFileSync(
      path.join(BLOG_DIR, `${slug}${MARKDOWN_EXTENSION}`),
      "utf-8",
    ),
  );
  return {
    meta: {
      ...postFrontMatterSchema.parse(data, {
        error: () => `invalid front matter in content/blog/${slug}.md`,
      }),
      slug,
    },
    markdown: content,
  };
}

export function listPosts(): PostMeta[] {
  return newestFirst(
    fs
      .readdirSync(BLOG_DIR)
      .filter((fileName) => fileName.endsWith(MARKDOWN_EXTENSION))
      .map(
        (fileName) =>
          readPostFile(path.basename(fileName, MARKDOWN_EXTENSION)).meta,
      ),
  );
}

/** Pre: slug comes from listPosts(); the route sets dynamicParams = false to guarantee it. */
export function readPost(slug: string): { meta: PostMeta; html: string } {
  const { meta, markdown } = readPostFile(slug);
  return { meta, html: marked.parse(markdown, { async: false }) };
}
