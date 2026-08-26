
import PostCard from "@/components/PostCards";
import { getPublishedPosts } from "@/lib/posts";

export default async function PostPage() {
  const posts = await getPublishedPosts();

  console.log("POSTS:", posts);

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="border-b border-zinc-200 pb-8">
        <p className="text-sm font-medium text-zinc-500">Writing</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          Posts
        </h1>
      </div>

      <div className="mt-2 divide-y divide-zinc-200">
      {posts.map((post) => (
            <PostCard key={post.id} post={post} />
      ))}
      </div>
    </main>
  );
}
