import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Input from '../components/Input';
import TextArea from '../components/TextArea';
import Button from '../components/Button';
import ErrorState from '../components/ErrorState';

export default function PostFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  useEffect(() => {
    if (isEdit) {
      supabase.from('posts').select('*').eq('id', id).single().then(({ data }) => {
        if (data) {
          setTitle(data.title);
          setContent(data.content);
        }
      });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!title.trim()) newErrors.title = '제목을 입력해주세요.';
    if (!content.trim()) newErrors.content = '내용을 입력해주세요.';
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    setServerError(null);

    const { error } = isEdit
      ? await supabase.from('posts').update({ title, content }).eq('id', id)
      : await supabase.from('posts').insert([{ title, content }]);

    setSubmitting(false);

    if (error) setServerError('저장에 실패했습니다: ' + error.message);
    else navigate('/posts');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEdit ? '글 수정하기' : '새 글 쓰기'}</h2>
      {serverError && <ErrorState message={serverError} />}
      <Input
        label="제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="제목을 입력하세요"
        error={errors.title}
      />
      <TextArea
        label="내용"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="내용을 입력하세요"
        error={errors.content}
      />
      <div style={{ display: "flex", gap: "8px" }}>
        <Button type="submit" disabled={submitting}>
          {submitting ? '저장 중...' : isEdit ? '수정 완료' : '등록하기'}
        </Button>
        <Button variant="secondary" onClick={() => navigate(-1)}>취소</Button>
      </div>
    </form>
  );
}
