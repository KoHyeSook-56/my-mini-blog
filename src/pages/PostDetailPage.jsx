import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import Button from '../components/Button';

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('posts').select('*').eq('id', id).single();
      if (error) setError('글을 찾을 수 없습니다.');
      else setPost(data);
      setLoading(false);
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) alert('삭제 실패: ' + error.message);
    else navigate('/posts');
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  return (
    <div>
      <h2>{post.title}</h2>
      <p style={{ whiteSpace: "pre-wrap", minHeight: "120px", lineHeight: "1.6" }}>{post.content}</p>
      <div style={{ display: "flex", gap: "8px", marginTop: "20px" }}>
        <Button onClick={() => navigate(`/posts/${id}/edit`)}>수정하기</Button>
        <Button variant="danger" onClick={handleDelete}>삭제하기</Button>
        <Button variant="secondary" onClick={() => navigate('/posts')}>목록으로</Button>
      </div>
    </div>
  );
}
