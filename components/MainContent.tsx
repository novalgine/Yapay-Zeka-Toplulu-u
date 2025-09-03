
import React, { useState, useEffect } from 'react';
import { Post, View, Filter, Sort } from '../types';
import { api } from '../services/mockApiService';
import PostCard from './PostCard';
import { AdjustmentsHorizontalIcon, CheckCircleIcon, FireIcon, SparklesIcon } from './icons/Icons';

interface MainContentProps {
  onNavigate: (view: View) => void;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  sort: Sort;
  onSortChange: (sort: Sort) => void;
}

const SortButton: React.FC<{
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center space-x-2 px-3 py-1.5 text-sm font-semibold rounded-md transition-colors ${
            isActive ? 'bg-brand-accent text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'
        }`}
    >
        {icon}
        <span>{label}</span>
    </button>
);


const MainContent: React.FC<MainContentProps> = ({ onNavigate, filter, onFilterChange, sort, onSortChange }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAndProcessPosts = async () => {
      setLoading(true);
      const allPosts = await api.getPosts();
      
      let filteredPosts = allPosts;
      if (filter.type === 'channel') {
        filteredPosts = allPosts.filter(p => p.channel === filter.value);
      } else if (filter.type === 'tag') {
        filteredPosts = allPosts.filter(p => p.tags.includes(filter.value));
      }

      let sortedPosts = [...filteredPosts];
      switch (sort) {
          case 'popular':
              sortedPosts.sort((a, b) => b.upvotes - a.upvotes);
              break;
          case 'solved':
              // Keep solved ones and sort them by date, could also filter
              sortedPosts.sort((a, b) => (b.status === 'solved' ? 1 : -1) - (a.status === 'solved' ? -1 : 1) || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
              break;
          case 'latest':
          default:
              sortedPosts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
              break;
      }
      
      setPosts(sortedPosts);
      setLoading(false);
    };

    fetchAndProcessPosts();
  }, [filter, sort]);
  
  const getTitle = () => {
      if (filter.type === 'all') return 'Tüm Sorular';
      if (filter.type === 'channel') return `#${filter.value}`;
      if (filter.type === 'tag') return `Etiket: #${filter.value}`;
      return 'Gönderiler';
  }

  if (loading) {
    return <div className="text-center p-10">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
        <h1 className="text-2xl font-bold text-white capitalize">{getTitle()}</h1>
        <div className="flex space-x-1 bg-gray-800 p-1 rounded-lg border border-gray-700">
            <SortButton label="En Son" icon={<SparklesIcon className="h-5 w-5"/>} isActive={sort === 'latest'} onClick={() => onSortChange('latest')} />
            <SortButton label="Popüler" icon={<FireIcon className="h-5 w-5"/>} isActive={sort === 'popular'} onClick={() => onSortChange('popular')} />
            <SortButton label="Çözülmüş" icon={<CheckCircleIcon className="h-5 w-5"/>} isActive={sort === 'solved'} onClick={() => onSortChange('solved')} />
        </div>
      </div>

      {posts.length > 0 ? (
        posts.map(post => <PostCard key={post.id} post={post} onNavigate={onNavigate} onFilterChange={onFilterChange} />)
      ) : (
        <div className="bg-gray-800 rounded-lg p-8 text-center text-gray-400">
          <h3 className="text-lg font-semibold">Gönderi Bulunamadı</h3>
          <p>Bu kriterlere uyan bir soru bulunamadı.</p>
        </div>
      )}
    </div>
  );
};

export default MainContent;
