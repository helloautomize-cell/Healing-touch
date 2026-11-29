// Markdown mirror of each patient answer page: /guides/<slug>/index.md
import { ANSWERS, getAnswer } from "@/content/answers/data";
import { answerMarkdown } from "@/lib/answers-text";

export const dynamicParams = false;

export function generateStaticParams() {
  return ANSWERS.map((a) => ({ slug: a.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) return new Response("Not found", { status: 404 });
  return new Response(answerMarkdown(a), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
