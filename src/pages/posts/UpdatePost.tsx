import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Post } from '../../models/post.model';
import { useUpdatePostMutation, useGetPostQuery } from '../../features/posts/post.api';
import PostForm from '../../components/posts/PostForm.component';
import { useAppSelector } from '../../hooks';
import Spinner from '../../components/_commons/Spinner';


const UpdatePost: React.FC = () => {

  const navigate = useNavigate();
  const { id } = useParams();
  const postId = Number(id);
  const { data: post, isLoading: isLoadingPost } = useGetPostQuery(postId as number);
  const [updatePost, { isLoading: isUpdating }] = useUpdatePostMutation();
  const auth = useAppSelector((state) => (state as any).auth);
  const [serverError, setServerError] = React.useState<string | null>(null)

  if (isLoadingPost) return <div className="p-4"><Spinner /> Загрузка...</div>;
  if (!post) return <div>Пост не найден.</div>;

  // Authorization: only author or admin can edit
  if (!auth || !auth.user || (auth.user.role !== 'admin' && auth.user.id !== post.authorId)) {
    return <div className="text-red-600">У вас нет прав для редактирования этого поста.</div>;
  }

  const handleUpdatePost = async (formData: Post) => {
    setServerError(null)
    const updatedPost: Post = {
      ...formData,
      id: post.id,
      createdAt: post.createdAt,
      authorId: post.authorId,
      authorName: post.authorName,
    };

    try {
      await updatePost(updatedPost).unwrap()
      navigate('/')
    } catch (err: any) {
      const msg = err?.data?.message || err?.error || 'Не удалось обновить пост'
      setServerError(String(msg))
    }
  };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 mt-3">Редактировать пост: {post.title}</h1>
      {isUpdating && (
        <div className="mb-4 flex items-center gap-2"><Spinner size={18} /> Сохранение...</div>
      )}
      {serverError && <div className="mb-4 text-red-600">{serverError}</div>}
  <PostForm post={post} onSubmit={handleUpdatePost} disabled={isUpdating} submitLabel={isUpdating ? 'Сохранение...' : 'Обновить'} />
    </div>
  );
};

export default UpdatePost;
