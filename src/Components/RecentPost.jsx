import PostCard from "./PostCard";
import { useGetRecentPostsQuery } from "../../services/ApiSlice";

export default function RecentPost() {
  const { data, isLoading, isError, error } = useGetRecentPostsQuery();

  // 1. Loading State (Production mein Skeleton ya Spinner dikhate hain)
  if (isLoading) {
    return <div className="status-msg">Loading posts...</div>;
  }

  // 2. Error State (Production mein user-friendly message)
  if (isError) {
    return (
      <div className="error-container">
        <p>Gomen! {error?.data?.message || "Failed to fetch posts"}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="Recentpost">
      <h2>Recent Posts</h2>
      <div className="postList">
        {data && data.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );
}
