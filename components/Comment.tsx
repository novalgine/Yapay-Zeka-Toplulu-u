
import React, { useState, useEffect } from 'react';
import { Comment as CommentType, User, View, Rank } from '../types';
import { api } from '../services/mockApiService';
import { ChevronUpIcon, CheckCircleIcon, StarIcon } from './icons/Icons';

interface CommentProps {
  comment: CommentType;
  onNavigate: (view: View) => void;
  isPostAuthor: boolean;
  onMarkAsSolution: (commentId: number) => void;
  isSolved: boolean;
}

const Comment: React.FC<CommentProps> = ({ comment, onNavigate, isPostAuthor, onMarkAsSolution, isSolved }) => {
  const [author, setAuthor] = useState<User | null>(null);
  
  useEffect(() => {
    api.getUser(comment.authorId).then(user => setAuthor(user || null));
  }, [comment.authorId]);

  if (!author) return null;
    
  const wrapperClass = comment.isSolution 
    ? "bg-brand-green/10 border-l-4 border-brand-green" 
    : author.rank === Rank.Mentor 
    ? "bg-gray-800/50 border-l-4 border-brand-purple"
    : "bg-gray-800 border-l-4 border-gray-700";


  return (
    <div className={`rounded-lg flex space-x-4 p-4 ${wrapperClass}`}>
      <div className="flex-shrink-0">
        <img 
          src={author.avatarUrl} 
          alt={author.name} 
          className="h-10 w-10 rounded-full cursor-pointer"
          onClick={() => onNavigate({ type: 'profile', userId: author.id })}
        />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
                <span 
                    className="font-bold text-white cursor-pointer hover:underline"
                    onClick={() => onNavigate({ type: 'profile', userId: author.id })}
                >
                    {author.name}
                </span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-700`}>{author.rank}</span>
                <span className="text-sm text-gray-400">· {new Date(comment.createdAt).toLocaleString('tr-TR')}</span>
            </div>
            {comment.isSolution && (
                 <div className="flex items-center space-x-1 text-brand-green font-semibold text-sm">
                    <CheckCircleIcon className="h-5 w-5"/>
                    <span>Çözüm</span>
                 </div>
            )}
        </div>
        <p className="text-gray-300 mt-2">{comment.body}</p>
        <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-4">
                 <button className="flex items-center space-x-1 text-gray-400 hover:text-white">
                    <ChevronUpIcon className="h-5 w-5" />
                    <span>{comment.upvotes}</span>
                </button>
                 {isPostAuthor && !isSolved && !comment.isSolution && (
                    <button 
                        onClick={() => onMarkAsSolution(comment.id)}
                        className="text-xs font-bold text-brand-green hover:underline">
                        ÇÖZÜM OLARAK İŞARETLE
                    </button>
                )}
            </div>
            <div className="flex items-center">
                 {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className={`h-4 w-4 ${i < Math.round(comment.avgPeerRating) ? 'text-brand-yellow' : 'text-gray-600'}`} />
                 ))}
                <span className="text-xs ml-2 text-gray-400">({comment.avgPeerRating.toFixed(1)} Puan)</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Comment;
