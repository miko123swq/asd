import React from 'react';
import { Post } from '../../models/post.model';
import { formatDate, formatTime, truncate } from '../../libs/utils.lib';
import { Link } from 'react-router-dom';
import { useDeletePostMutation } from '../../features/posts/post.api';
import { useAppSelector } from '../../hooks';

interface PostItemProps {
  post: Post;
}

const PostItem: React.FC<PostItemProps> = ({ post }) => {

  const [deletePost] = useDeletePostMutation()
  const auth = useAppSelector((state) => (state as any).auth)

  const handleDeletePost = (id?: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этот пост?')) {
      deletePost(id);
    }
  };

  return (
    <div className='w-full flex flex-col'>
        <div className='relative w-full h-48 bg-gray-300 rounded-xl transition duration-300 ease-in-out transform hover:scale-105'>
            <img className='absolute top-0 left-0 w-full h-full object-cover rounded-xl' src={post.image} alt=''  />
            <span className='absolute top-3 right-3 bg-black/80 text-xs text-white font-normal px-2.5 py-2 rounded-xl'>{post.category}</span>
        </div>
        <div className='w-full text-xs font-light text-gray-500 px-2 mt-4'>
            {formatDate(post.createdAt) + ' ' + formatTime(post.createdAt)}
        </div>
        <div className='w-full text-2xl font-semibold text-gray-900 px-2 mt-2 truncate'>
            {post.title}
        </div>
        <div className='w-full h-44 overflow-hidden text-base font-normal text-gray-900 px-2 mt-2'>
          {truncate(post.description, 300)}
        </div>
        <div className='w-full h-[0.025em] bg-gray-400/90 mt-2'></div>
        {auth && auth.user && (auth.user.role === 'admin' || auth.user.id === post.authorId) && (
          <div className='w-full flex flex-row justify-between px-2 mt-2'>
            <Link className='text-indigo-500 underline underline-offset-2' to={`/post/${post.id}`}>Подробнее</Link>
            {auth && auth.user && (auth.user.role === 'admin' || auth.user.id === post.authorId) && (
              <div>
                <Link className='text-indigo-500 underline underline-offset-2 mr-4' to={`/posts/update/${post.id}`} state={{ post: post }} >Редактировать</Link>
                <button className='text-red-500 underline underline-offset-2' onClick={() => handleDeletePost(post.id)} >Удалить</button>
              </div>
            )}
          </div>
        )}
     </div>
  );
};

export default PostItem;
