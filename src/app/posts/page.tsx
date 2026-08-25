
import PostCard from "@/components/PostCards";
import { getPublishedPosts } from "@/lib/posts";

export default async function PostPage() {
  const posts = await getPublishedPosts();

  console.log("POSTS:", posts);

  return (
    <main>
      <h1>Posts</h1>

      {posts.map((post) => (
            <PostCard key={post.id} post={post} />
      ))}
    </main>
  );
}
