    import Link from "next/link";
    import type { Post } from "@/types/post";

    type PostCardProps = {
        post: Post;
    };

    export default function PostCard({post}: PostCardProps){
        return (

            <article className="py-8 first:pt-8 sm:py-10">
                <Link
                    href={"/posts/" + post.slug}
                    className="group block rounded-lg -mx-3 px-3 py-2 transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-500">
                    <span className="font-medium text-zinc-700">{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-zinc-300" aria-hidden="true" />
                    <time>{post.date}</time>
                </div>

                <h2 className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-zinc-600 sm:text-2xl">
                    {post.title}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600 sm:text-base">
                    {post.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) =>(
                        <span key={tag} className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-600">
                            #{tag}
                        </span>
                    ))}
                </div>
                </Link>
            </article>
        );
    }
