
import React, { useState, useEffect, useCallback } from 'react';
import { Post, Comment as CommentType, User, View, Filter } from '../types';
import { api } from '../services/mockApiService';
import Comment from './Comment';
import { ChevronUpIcon, MessageIcon, CheckCircleIcon, ArrowLeftIcon } from './icons/Icons';

interface PostDetailViewProps {
  postId: number;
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

const PostDetailView: React.FC<PostDetailViewProps> = ({ postId, onNavigate, onFilterChange }) => {
  const [post, setPost] = useState<Post | null>(null);
  const [author, setAuthor] = useState<User | null>(null);
  const [comments, setComments] = useState<CommentType[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Mock current user ID
  const currentUserId = 2; 

  const fetchPostData = useCallback(async () => {
    setLoading(true);
    const postData = await api.getPost(postId);
    if (postData) {
      setPost(postData);
      const authorData = await api.getUser(postData.authorId);
      setAuthor(authorData || null);
      const commentsData = await api.getCommentsForPost(postId);
      setComments(commentsData);
    }
    setLoading(false);
  }, [postId]);

  useEffect(() => {
    fetchPostData();
  }, [fetchPostData]);

  const handleMarkAsSolution = (commentId: number) => {
    if(post && post.authorId === currentUserId) {
        setPost(prevPost => prevPost ? { ...prevPost, status: 'solved', solutionId: commentId } : null);
        setComments(prevComments => prevComments.map(c => 
            c.id === commentId ? { ...c, isSolution: true } : { ...c, isSolution: false }
        ));
    }
  };

  if (loading || !post || !author) {
    return <div className="text-center p-10">Yükleniyor...</div>;
  }

  return (
    <div>
        <button onClick={() => onNavigate({ type: 'home' })} className="flex items-center space-x-2 text-gray-400 hover:text-white mb-4">
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Geri Dön</span>
        </button>

      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img src={author.avatarUrl} alt={author.name} className="h-12 w-12 rounded-full" />
            <div>
              <p onClick={() => onNavigate({ type: 'profile', userId: author.id})} className="font-bold text-white cursor-pointer hover:underline">{author.name}</p>
              <p className="text-sm text-gray-400">@{author.handle} · {new Date(post.createdAt).toLocaleString('tr-TR')}</p>
            </div>
          </div>
          {post.status === 'solved' && (
            <div className="flex items-center space-x-2 bg-brand-green/20 text-brand-green text-sm font-semibold px-3 py-1 rounded-full">
              <CheckCircleIcon className="h-5 w-5" />
              <span>Çözüldü</span>
            </div>
          )}
        </div>
        <h1 className="text-2xl font-bold text-white mb-4">{post.title}</h1>
        <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{post.body}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.map(tag => (
             <button key={tag} 
              onClick={(e) => { e.stopPropagation(); onFilterChange({ type: 'tag', value: tag })}}
              className={`text-xs font-semibold px-2 py-1 rounded-full transition-colors ${getTagColor(tag)}`}>
              #{tag}
            </button>
          ))}
        </div>
        <div className="border-t border-gray-700 mt-6 pt-4 flex items-center space-x-6 text-gray-400">
            <div className="flex items-center space-x-2"><ChevronUpIcon className="h-5 w-5" /> <span>{post.upvotes} Beğeni</span></div>
            <div className="flex items-center space-x-2"><MessageIcon className="h-5 w-5" /> <span>{comments.length} Yorum</span></div>
        </div>
      </div>
      
      <div className="mt-6">
        <h2 className="text-xl font-bold text-white mb-4">{comments.length} Yorum</h2>
        <div className="space-y-4">
          {comments.sort((a,b) => (b.isSolution ? 1 : -1) - (a.isSolution ? -1 : 1) || new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()).map(comment => (
            <Comment 
                key={comment.id} 
                comment={comment} 
                onNavigate={onNavigate} 
                isPostAuthor={post.authorId === currentUserId}
                onMarkAsSolution={handleMarkAsSolution}
                isSolved={post.status === 'solved'}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostDetailView;
