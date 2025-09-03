
import React, { useState, useEffect } from 'react';
import { View, Filter, User } from '../types';
import { HomeIcon, TrophyIcon, HashtagIcon } from './icons/Icons';
import { api } from '../services/mockApiService';

interface SidebarProps {
    onNavigate: (view: View) => void;
    onFilterChange: (filter: Filter) => void;
    activeFilter: Filter;
}

const channels = ["llm", "agent", "n8n", "prompt", "veri", "başlangıç"];

const Sidebar: React.FC<SidebarProps> = ({ onNavigate, onFilterChange, activeFilter }) => {
    const [topUsers, setTopUsers] = useState<User[]>([]);

    useEffect(() => {
        const fetchTopUsers = async () => {
            const users = await api.getUsers();
            const sorted = [...users].sort((a, b) => b.karma - a.karma).slice(0, 3);
            setTopUsers(sorted);
        };
        fetchTopUsers();
    }, []);

    const NavLink: React.FC<{
        onClick: () => void;
        isActive: boolean;
        icon: React.ReactNode;
        label: string;
    }> = ({ onClick, isActive, icon, label }) => (
        <a
            href="#"
            onClick={(e) => { e.preventDefault(); onClick(); }}
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
                isActive ? 'bg-brand-accent/20 text-white font-semibold' : 'text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
        >
            {icon}
            <span>{label}</span>
        </a>
    );

    return (
        <aside className="w-64 bg-gray-800 p-4 border-r border-gray-700 flex-shrink-0 hidden md:flex md:flex-col">
            <nav className="flex flex-col space-y-2">
                <NavLink onClick={() => onFilterChange({type: 'all', value: 'all'})} isActive={activeFilter.type === 'all'} icon={<HomeIcon className="h-5 w-5" />} label="Anasayfa" />
                <NavLink onClick={() => onNavigate({type: 'leaderboard'})} isActive={false} icon={<TrophyIcon className="h-5 w-5" />} label="Liderlik Tablosu" />
            </nav>
            <div className="mt-6">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">Kanallar</h2>
                <nav className="flex flex-col space-y-1">
                    {channels.map(channel => (
                        <NavLink 
                            key={channel}
                            onClick={() => onFilterChange({type: 'channel', value: channel})} 
                            isActive={activeFilter.type === 'channel' && activeFilter.value === channel} 
                            icon={<HashtagIcon className="h-5 w-5" />} 
                            label={channel}
                        />
                    ))}
                </nav>
            </div>
            <div className="mt-auto pt-6">
                 <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider px-3 mb-3">Top Katkıda Bulunanlar</h2>
                 <div className="space-y-3">
                     {topUsers.map((user, index) => (
                         <div key={user.id} onClick={() => onNavigate({ type: 'profile', userId: user.id})} className="flex items-center space-x-3 cursor-pointer group px-3">
                            <img src={user.avatarUrl} alt={user.name} className="h-8 w-8 rounded-full" />
                            <div>
                                <p className="text-sm font-semibold text-white group-hover:text-brand-accent">{user.name}</p>
                                <p className="text-xs text-gray-400">{user.karma} KARMA</p>
                            </div>
                         </div>
                     ))}
                 </div>
            </div>
        </aside>
    );
};

export default Sidebar;
