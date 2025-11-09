// src/components/PostForm.tsx

import React from 'react';
import { Post } from '../../models/post.model';
import { imageUrls } from '../../libs/imageBank.lib';
import { useGetCategoriesQuery } from '../../features/categories/category.api';
import { Category } from '../../models/category.model';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

interface PostFormProps {
  post?: Post;
  onSubmit: (formData: Post) => void;
  disabled?: boolean;
  submitLabel?: string;
}

const schema = z.object({
  title: z.string().min(3, 'Заголовок должен быть не менее 3 символов'),
  description: z.string().min(10, 'Описание должно быть не менее 10 символов'),
  image: z.string().url().optional(),
  category: z.string().min(1, 'Требуется категория'),
});

type FormSchema = z.infer<typeof schema>;

const PostForm: React.FC<PostFormProps> = ({ post, onSubmit, disabled = false, submitLabel = 'Сохранить' }) => {

  const { data: categories } = useGetCategoriesQuery('categories');
  const defaultCategory = categories && categories.length > 0 ? categories[0].name : '';

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: post?.title || '',
      description: post?.description || '',
      image: post?.image || imageUrls[0],
      category: post?.category || defaultCategory,
    }
  });

  const watchedImage = watch('image');

  const onFormSubmit = (data: FormSchema) => {
    const payload: Post = {
      ...data,
      image: data.image || imageUrls[0],
      createdAt: post?.createdAt || new Date().toISOString(),
      id: post?.id,
      authorId: post?.authorId,
      authorName: post?.authorName,
    };
    onSubmit(payload);
  }

  const getRandomImageUrl = () =>  {
    const randomIndex = Math.floor(Math.random() * imageUrls.length);
    setValue('image', imageUrls[randomIndex]);
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>

    <label className="block text-gray-700 font-bold mb-2">
      Изображение
    </label>

      <div className='relative w-full h-80 bg-indigo-400/80 mb-5 rounded-xl'>

        <div className='absolute top-0 left-0 w-full h-full'>
            <img className='w-full h-full object-cover rounded-xl' src={watchedImage || imageUrls[0]} alt=''  />
        </div>

    <div onClick={getRandomImageUrl}  className="absolute bottom-5 right-5 bg-indigo-500/70 hover:bg-indigo-700/90 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline cursor-pointer">
      Обновить изображение
     </div>

      </div>

      <div className="mb-4">
        <label htmlFor="title" className="block text-gray-700 font-bold mb-2">
          Заголовок
        </label>
        <input
          {...register('title')}
          type="text"
          id="title"
          className="border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
        {errors.title && <div className="text-red-600 text-sm mt-1">{errors.title.message}</div>}
      </div>

      <div className="mb-4">
        <label htmlFor="category" className="block text-gray-700 font-bold mb-2">
          Категория
        </label>
        <select
          {...register('category')}
          id="category"
          className="w-full border rounded py-2 px-3 text-gray-700"
        >
          {categories &&
            categories.map((c: Category) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
        </select>
        {errors.category && <div className="text-red-600 text-sm mt-1">{errors.category.message}</div>}
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-gray-700 font-bold mb-2">
          Описание
        </label>
        <textarea
          {...register('description')}
          id="description"
          className="border rounded w-full h-44 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
        {errors.description && <div className="text-red-600 text-sm mt-1">{errors.description.message}</div>}
      </div>

      <div className='flex flex-row justify-end mt-2'>
        <button
            type="submit"
            disabled={disabled}
            className={`bg-indigo-500 ${disabled ? 'opacity-60 cursor-not-allowed' : 'hover:bg-indigo-700'} text-white font-bold py-2 px-6 rounded focus:outline-none focus:shadow-outline`}
        >
            {submitLabel}
        </button>
      </div>

    </form>
  );
};

export default PostForm;
