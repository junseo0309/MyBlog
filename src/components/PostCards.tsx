import Link from "next/link";
import type { Post } from "@/types/post";

type PostCardProps = {
    post: Post;
};

export default function PostCard({post}: PostCardProps){
    return (

        <article>
            <Link href={"/posts/" + post.slug}>
            <h2>{post.title}</h2>
            </Link>

            <p>{post.summary}</p>

            <p>{post.category}</p>

            <p>{post.date}</p>

            <div>
                {post.tags.map((tag) =>(
                    <span key={tag}>#{tag}</span>
                ))}
            </div>
        </article>
    );
}