import React from 'react';
import { Post } from '../../models/post.model';
import { useAddNewPostMutation } from '../../features/posts/post.api';
import PostForm from '../../components/posts/PostForm.component';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import Spinner from '../../components/_commons/Spinner';

const CreatePost: React.FC = () => {

  const navigate = useNavigate();
  const [addNewPost, { isLoading }] = useAddNewPostMutation()
  const auth = useAppSelector((state) => (state as any).auth)
  const [serverError, setServerError] = React.useState<string | null>(null)

  const handleCreatePost = async (formData: Post) => {
    setServerError(null)
    const newPost: Post = {
      ...formData,
      createdAt: new Date().toISOString(),
      authorId: auth?.user?.id,
  authorName: auth?.user?.name || auth?.user?.username || 'Неизвестно',
    };

    try {
      await addNewPost(newPost).unwrap()
      navigate('/')
    } catch (err: any) {
      const msg = err?.data?.message || err?.error || 'Не удалось создать пост'
      setServerError(String(msg))
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mt-3 mb-4">Создать пост</h1>
      {isLoading && (
        <div className="mb-4 flex items-center gap-2"><Spinner size={18} /> Сохранение...</div>
      )}
      {serverError && <div className="mb-4 text-red-600">{serverError}</div>}
      <PostForm onSubmit={handleCreatePost} disabled={isLoading} submitLabel={isLoading ? 'Сохранение...' : 'Создать'} />
    </div>
  );
};

export default CreatePost;
