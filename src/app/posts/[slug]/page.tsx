import {notFound} from "next/navigation";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { 
    getPostByslug,
    getPostContent,
} from "@/lib/posts";


export default async function PostDetailPage({
    params,
}: {
    params: Promise<{ slug: string}>;
}) {
    const {slug} = await params;

    const post = await getPostByslug(slug);

    if(!post){
        notFound();
    }

    const content = await getPostContent(post.id);

    console.log("BLOCKS", content);

    return (
        <main className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
            <article>
            <header className="border-b border-zinc-200 pb-10">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-500">
                    <span className="font-medium text-zinc-700">{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-zinc-300" aria-hidden="true" />
                    <time>{post.date}</time>
                </div>

                <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl sm:leading-tight">
                    {post.title}
                </h1>

                <p className="mt-5 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">{post.summary}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-600">
                        #{tag}
                    </span>
                ))}
                </div>
            </header>
            
            <MarkdownRenderer content={content}/>
            </article>
        </main>
    )
}
