import {posts} from "@/data/posts";
import {notFound} from "next/navigation";
import NotionRenderer from "@/components/NotionRenderer";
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

    const blocks = await getPostContent(post.id);

    console.log("BLOCKS", blocks);

    return (
        <main>          
            <h1>{post.title}</h1>

            <p>{post.summary}</p>
            <p>{post.category}</p>
            <p>{post.date}</p>

            <div>
                {post.tags.map((tag) => (
                    <span key={tag}>#{tag} </span>
                ))}
            </div>

            <hr />
            
            <NotionRenderer blocks={blocks}/>
            
        </main>
    )
}