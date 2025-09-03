
import React, { useState, useEffect } from 'react';
import { Post, User, View, Filter } from '../types';
import { api } from '../services/mockApiService';
import { ChevronUpIcon, MessageIcon, CheckCircleIcon } from './icons/Icons';

interface PostCardProps {
  post: Post;
  onNavigate: (view: View) => void;
  onFilterChange: (filter: Filter) => void;
}

const tagColors = [
  'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30',
  'bg-green-500/20 text-green-400 hover:bg-green-500/30',
  'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30',
  'bg-purple-500/20 text-purple-400 hover:bg-purple-500/30',
  'bg-pink-500/20 text-pink-400 hover:bg-pink-500/30',
  'bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30',
];

const getTagColor = (tag: string) => {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = tag.charCodeAt(i) + ((hash << 5) - hash);
  }
  return tagColors[Math.abs(hash) % tagColors.length];
};


const PostCard: React.FC<PostCardProps> = ({ post, onNavigate, onFilterChange }) => {
  const [author, setAuthor] = useState<User | null>(null);

  useEffect(() => {
    api.getUser(post.authorId).then(user => setAuthor(user || null));
  }, [post.authorId]);

  const cardBorderColor = post.status === 'solved' ? 'border-brand-green' : 'border-gray-700';

  return (
    <div
      onClick={() => onNavigate({ type: 'post', postId: post.id })}
      className={`bg-gray-800 rounded-lg border ${cardBorderColor} p-4 cursor-pointer hover:bg-gray-700/50 transition-all duration-200 flex space-x-4`}
    >
      <div className="flex flex-col items-center space-y-1 text-gray-400 pt-1">
        <ChevronUpIcon className="h-5 w-5 hover:text-white" />
        <span className="font-bold text-sm text-white">{post.upvotes}</span>
        {post.status === 'solved' ? (
          <CheckCircleIcon className="h-6 w-6 text-brand-green" />
        ) : (
          <MessageIcon className="h-6 w-6" />
        )}
        <span className="text-xs">{post.commentsCount}</span>
      </div>
      <div className="flex-1">
        <div className="flex items-center space-x-2 text-sm text-gray-400 mb-2">
          {author && (
            <>
              <img src={author.avatarUrl} alt={author.name} className="h-6 w-6 rounded-full" />
              <span onClick={(e) => { e.stopPropagation(); onNavigate({ type: 'profile', userId: author.id })}} className="font-semibold text-white hover:underline">{author.name}</span>
              <span>·</span>
            </>
          )}
          <span>{new Date(post.createdAt).toLocaleDateString('tr-TR')}</span>
        </div>
        <h2 className="text-lg font-bold text-white mb-2">{post.title}</h2>
        <div className="flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <button key={tag} 
              onClick={(e) => { e.stopPropagation(); onFilterChange({ type: 'tag', value: tag })}}
              className={`text-xs font-semibold px-2 py-1 rounded-full transition-colors ${getTagColor(tag)}`}>
              #{tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostCard;
