
import React, { useState, useCallback } from 'react';
import { View, Filter, Sort } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PostDetailView from './components/PostDetailView';
import ProfileView from './components/ProfileView';
import Leaderboard from './components/Leaderboard';
import MainContent from './components/MainContent';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>({ type: 'home' });
  const [filter, setFilter] = useState<Filter>({ type: 'all', value: 'all' });
  const [sort, setSort] = useState<Sort>('latest');
  
  const navigate = useCallback((view: View) => {
    setCurrentView(view);
  }, []);

  const handleFilterChange = useCallback((newFilter: Filter) => {
    setFilter(newFilter);
    navigate({ type: 'home' });
  }, [navigate]);

  const renderCurrentView = () => {
    switch (currentView.type) {
      case 'home':
        return <MainContent 
                  onNavigate={navigate} 
                  filter={filter} 
                  onFilterChange={handleFilterChange}
                  sort={sort}
                  onSortChange={setSort}
                />;
      case 'post':
        return <PostDetailView postId={currentView.postId} onNavigate={navigate} onFilterChange={handleFilterChange} />;
      case 'profile':
        // FIX: Pass onFilterChange to ProfileView to fix missing prop error in PostCard.
        return <ProfileView userId={currentView.userId} onNavigate={navigate} onFilterChange={handleFilterChange} />;
      case 'leaderboard':
        return <Leaderboard onNavigate={navigate} />;
      default:
         return <MainContent 
                  onNavigate={navigate} 
                  filter={filter} 
                  onFilterChange={handleFilterChange}
                  sort={sort}
                  onSortChange={setSort}
                />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-300 font-sans flex flex-col">
      <Header onNavigate={navigate} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onNavigate={navigate} onFilterChange={handleFilterChange} activeFilter={filter} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  );
};

export default App;
