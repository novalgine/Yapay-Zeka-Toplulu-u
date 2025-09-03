
import React from 'react';
import { User, View, Rank } from '../types';
import { BellIcon, FireIcon, PlusIcon } from './icons/Icons';

interface HeaderProps {
    onNavigate: (view: View) => void;
}

const rankColors: Record<string, string> = {
    [Rank.Cırak]: "bg-gray-500",
    [Rank.Uygulayıcı]: "bg-green-500",
    [Rank.Geliştirici]: "bg-blue-500",
    [Rank.Uzman]: "bg-indigo-500",
    [Rank.Mentor]: "bg-purple-500",
};

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    // Mock current user
    const currentUser: User | null = {
      id: 1,
      name: "Ali Veli",
      handle: "aliveli",
      avatarUrl: "https://picsum.photos/seed/user1/100/100",
      rank: Rank.Mentor,
      karma: 1620,
      badges: [],
      bio: '',
      createdAt: ''
    };

    const userRankColorClass = currentUser ? (rankColors[currentUser.rank] || "bg-gray-500").replace('bg-', 'border-') : 'border-gray-500';

    return (
        <header className="bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center space-x-4">
                <div onClick={() => onNavigate({ type: 'home' })} className="cursor-pointer flex items-center space-x-2">
                    <FireIcon className="h-8 w-8 text-brand-accent" />
                    <h1 className="text-xl font-bold text-white hidden md:block">Yapay Zeka Topluluğu</h1>
                </div>
            </div>
            <div className="flex-1 max-w-xl mx-4">
                <input
                    type="text"
                    placeholder="Toplulukta ara..."
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                />
            </div>
            <div className="flex items-center space-x-4">
                <button className="bg-brand-accent hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center space-x-2">
                    <PlusIcon className="h-5 w-5" />
                    <span className="hidden sm:inline">Yeni Soru Sor</span>
                </button>
                <button className="p-2 rounded-full hover:bg-gray-700">
                    <BellIcon className="h-6 w-6 text-gray-400" />
                </button>
                {currentUser && (
                     <div onClick={() => onNavigate({ type: 'profile', userId: currentUser.id })} className="cursor-pointer flex items-center space-x-3">
                        <img src={currentUser.avatarUrl} alt={currentUser.name} className={`h-10 w-10 rounded-full border-2 ${userRankColorClass}`} />
                        <div className="hidden md:block">
                            <p className="font-semibold text-white">{currentUser.name}</p>
                             <div className="flex items-center space-x-2">
                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full text-white ${rankColors[currentUser.rank]}`}>{currentUser.rank}</span>
                                <p className="text-sm text-gray-400">{currentUser.karma} KARMA</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
