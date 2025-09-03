
import React, { useState, useEffect } from 'react';
import { User, View } from '../types';
import { api } from '../services/mockApiService';
import { TrophyIcon } from './icons/Icons';

interface LeaderboardProps {
  onNavigate: (view: View) => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ onNavigate }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState<'weekly' | 'monthly' | 'all'>('all');

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      const allUsers = await api.getUsers();
      // In a real app, range would filter users based on activity in that timeframe.
      // Here, we just sort all users.
      const sortedUsers = [...allUsers].sort((a, b) => b.karma - a.karma);
      setUsers(sortedUsers);
      setLoading(false);
    };

    fetchUsers();
  }, [range]);

  const getRankColor = (index: number) => {
    if (index === 0) return 'bg-yellow-500/20 text-yellow-400';
    if (index === 1) return 'bg-gray-400/20 text-gray-300';
    if (index === 2) return 'bg-yellow-800/20 text-yellow-600';
    return 'bg-gray-700 text-gray-400';
  };

  if (loading) {
    return <div className="text-center p-10">Liderlik Tablosu Yükleniyor...</div>;
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center">
            <TrophyIcon className="h-7 w-7 mr-2 text-brand-yellow"/>
            Liderlik Tablosu
        </h1>
        <div className="flex space-x-1 bg-gray-700 p-1 rounded-lg">
          {(['all', 'monthly', 'weekly'] as const).map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${
                range === r ? 'bg-brand-accent text-white' : 'text-gray-400 hover:bg-gray-600'
              }`}
            >
              {r === 'all' ? 'Tümü' : r === 'monthly' ? 'Aylık' : 'Haftalık'}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {users.map((user, index) => (
          <div
            key={user.id}
            onClick={() => onNavigate({type: 'profile', userId: user.id})}
            className="flex items-center bg-gray-700/50 p-3 rounded-lg cursor-pointer hover:bg-gray-700"
          >
            <div className={`w-10 h-10 flex items-center justify-center font-bold text-lg rounded-full mr-4 ${getRankColor(index)}`}>
              {index + 1}
            </div>
            <img src={user.avatarUrl} alt={user.name} className="h-12 w-12 rounded-full mr-4" />
            <div className="flex-1">
              <p className="font-bold text-white">{user.name}</p>
              <p className="text-sm text-gray-400">@{user.handle}</p>
            </div>
            <div className="text-right">
                <p className="font-bold text-lg text-brand-accent">{user.karma.toLocaleString('tr-TR')}</p>
                <p className="text-xs text-gray-500">KARMA</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
