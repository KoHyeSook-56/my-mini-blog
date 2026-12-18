import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts';
import Card from '../components/Card';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import Input from '../components/Input';

export default function PostListPage() {
  const { posts, loading, error } = usePosts();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Input
        placeholder="제목으로 검색해보세요..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filteredPosts.length === 0 ? (
        <EmptyState message="조건에 맞는 글이 없습니다." />
      ) : (
        filteredPosts.map((post) => (
          <Card key={post.id} onClick={() => navigate(`/posts/${post.id}`)}>
            <h3 style={{ margin: "0 0 8px 0" }}>{post.title}</h3>
            <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>
              {post.content.slice(0, 50)}...
            </p>
          </Card>
        ))
      )}
    </div>
  );
}
