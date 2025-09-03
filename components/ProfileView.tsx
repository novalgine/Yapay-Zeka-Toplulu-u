
import React, { useState, useEffect } from 'react';
// FIX: Import Filter type.
import { User, View, Post, Filter } from '../types';
import { api } from '../services/mockApiService';
import PostCard from './PostCard';

interface ProfileViewProps {
  userId: number;
  onNavigate: (view: View) => void;
  // FIX: Add onFilterChange to props interface.
  onFilterChange: (filter: Filter) => void;
}

// FIX: Accept onFilterChange in component props.
const ProfileView: React.FC<ProfileViewProps> = ({ userId, onNavigate, onFilterChange }) => {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      setLoading(true);
      const userData = await api.getUser(userId);
      setUser(userData || null);
      if (userData) {
        const allPosts = await api.getPosts();
        setPosts(allPosts.filter(p => p.authorId === userData.id));
      }
      setLoading(false);
    };

    fetchProfileData();
  }, [userId]);

  if (loading || !user) {
    return <div className="text-center p-10">Profil Yükleniyor...</div>;
  }
  
  const rankColors: Record<string, string> = {
    "Çırak": "bg-gray-500",
    "Uygulayıcı": "bg-green-500",
    "Geliştirici": "bg-blue-500",
    "Uzman": "bg-indigo-500",
    "Mentor": "bg-purple-500",
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-6">
          <img src={user.avatarUrl} alt={user.name} className="h-32 w-32 rounded-full border-4 border-brand-accent mb-4 md:mb-0" />
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-3">
                <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full text-white ${rankColors[user.rank]}`}>{user.rank}</span>
            </div>
            <p className="text-gray-400 mt-1">@{user.handle}</p>
            <p className="text-gray-300 mt-4 max-w-2xl">{user.bio}</p>
            <div className="mt-4 text-sm text-gray-500">
                Topluluğa Katılım: {new Date(user.createdAt).toLocaleDateString('tr-TR')}
            </div>
          </div>
          <div className="text-center mt-4 md:mt-0">
            <p className="text-4xl font-bold text-brand-accent">{user.karma.toLocaleString('tr-TR')}</p>
            <p className="text-sm text-gray-500 uppercase">KARMA</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-6">
            <h3 className="text-lg font-semibold text-white mb-3">Kazanılan Rozetler</h3>
            {user.badges.length > 0 ? (
                 <div className="flex flex-wrap gap-4">
                    {user.badges.map(badge => (
                        <div key={badge.id} className="flex items-center space-x-3 bg-gray-700/50 p-3 rounded-lg">
                            <span className="text-2xl">{badge.icon}</span>
                            <div>
                                <p className="font-semibold text-white">{badge.name}</p>
                                <p className="text-xs text-gray-400">{badge.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-400">Henüz kazanılmış rozet yok.</p>
            )}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-white mb-4">Son Aktiviteler</h2>
        <div className="space-y-4">
          {posts.length > 0 ? (
            // FIX: Pass onFilterChange to PostCard to satisfy its prop requirements.
            posts.map(post => <PostCard key={post.id} post={post} onNavigate={onNavigate} onFilterChange={onFilterChange} />)
          ) : (
            <div className="bg-gray-800 rounded-lg p-6 text-center text-gray-400">
                Bu kullanıcının henüz bir gönderisi yok.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
