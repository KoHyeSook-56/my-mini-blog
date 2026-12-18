import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", padding: "60px 0" }}>
      <h1>나만의 미니 기록장</h1>
      <p style={{ color: "#666", marginBottom: "24px" }}>React SPA와 Supabase로 만든 첫 번째 웹사이트입니다.</p>
      <Button onClick={() => navigate('/posts')}>글 목록 보러가기</Button>
    </div>
  );
}
