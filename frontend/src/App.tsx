import { useEffect, useState, cache } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:4000");

type Post = {
  id: number | string;
  title?: string;
  [key: string]: unknown;
};

const loadPosts = cache(async (): Promise<Post[]> => {
  try {
    const response = await fetch("http://localhost:3000/posts");
    const data: unknown = await response.json();
    if (Array.isArray(data)) {
      return data as Post[];
    }
    return [];
  } catch (err) {
    console.log(err);

    return [];
  }
});

function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    async function postApi() {
      const cachedPost = localStorage.getItem("posts");
      if (cachedPost) {
        setPosts(JSON.parse(cachedPost));
      } else {
        const newPost = await loadPosts();
        localStorage.setItem("posts", JSON.stringify(newPost));
        setPosts(newPost);
      }
      socket.on("refresh_products", async () => {
        console.log("🔄 Refresh triggered!");
        const newPost = await loadPosts();
        console.log(newPost)
        localStorage.setItem("posts", JSON.stringify(newPost));
        setPosts(newPost);
      });
    }

    postApi();

    return () => {
      socket.off("refresh_products");
    };
  }, []);

  return (
    <>
      <h1>Hello</h1>
      {posts && posts.length > 0 ? (
        <ul>
          {posts.map((post: Post, index: number) => (
            <li key={post?.id ?? index}>
              {post?.title ?? String(post?.id ?? index)}
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts found</p>
      )}
    </>
  );
}

function App() {
  return <PostsList />;
}

export default App;
