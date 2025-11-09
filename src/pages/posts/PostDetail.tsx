import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useGetPostQuery } from '../../features/posts/post.api'
import { useAppSelector } from '../../hooks'
import Spinner from '../../components/_commons/Spinner'

const PostDetail: React.FC = () => {
  const { id } = useParams()
  const postId = Number(id)
  const { data: post, isLoading, error } = useGetPostQuery(postId)
  const auth = useAppSelector((state) => (state as any).auth)

  if (isLoading) return <div className="p-4 flex items-center gap-2"><Spinner size={18} /> Загрузка поста...</div>
  if (error || !post) return <div className="p-4 text-red-600">Пост не найден.</div>

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="mb-4">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <div className="text-sm text-gray-500">Автор: {post.authorName || 'Неизвестно'} — {new Date(post.createdAt).toLocaleString()}</div>
      </div>
      {post.image && <img src={post.image} alt={post.title} className="w-full rounded-lg mb-4" />}
      <div className="prose max-w-none">{post.description}</div>

      <div className="mt-6">
        {auth && auth.user && (auth.user.role === 'admin' || auth.user.id === post.authorId) && (
          <Link to={`/posts/update/${post.id}`} className="mr-4 text-indigo-600 underline">Редактировать</Link>
        )}
        <Link to="/" className="text-gray-600 underline">Назад</Link>
      </div>
    </div>
  )
}

export default PostDetail
