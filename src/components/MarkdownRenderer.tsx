import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownRendererProps = {
    content: string;
};

export default function MarkdownRenderer({
    content,
}: MarkdownRendererProps) {
    return (
        <div className="prose prose-zinc mt-10 max-w-none text-[1rem] leading-8 prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-zinc-950 prose-h2:mt-12 prose-h2:mb-4 prose-h3:mt-8 prose-p:my-5 prose-a:font-medium prose-a:text-sky-700 prose-a:underline prose-a:decoration-sky-300 prose-a:underline-offset-4 hover:prose-a:text-sky-900 prose-strong:text-zinc-950 prose-code:rounded prose-code:bg-zinc-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-medium prose-code:text-zinc-800 prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-xl prose-pre:border prose-pre:border-zinc-800 prose-pre:bg-zinc-900 prose-pre:px-5 prose-pre:py-4 prose-blockquote:border-l-zinc-300 prose-blockquote:font-normal prose-blockquote:text-zinc-600 prose-li:marker:text-zinc-400 prose-img:rounded-xl prose-img:border prose-img:border-zinc-200">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content}
            </ReactMarkdown>
        </div>
    );
}
