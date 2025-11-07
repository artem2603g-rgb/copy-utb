import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoGrid from './components/VideoGrid';
import VideoPlayer from './components/VideoPlayer';
import Library from './components/Library';
import History from './components/History';
import WatchLater from './components/WatchLater';
import LikedVideos from './components/LikedVideos';
import YourVideos from './components/YourVideos';
import Shorts from './components/Shorts';
import Subscriptions from './components/Subscriptions';
import { Video } from './types';

export type View = 'home' | 'video' | 'shorts' | 'subscriptions' | 'library' | 'history' | 'your_videos' | 'watch_later' | 'liked_videos';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  
  const navigateTo = (view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleSelectVideo = (video: Video) => {
    setSelectedVideo(video);
    navigateTo('video');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'video':
        return selectedVideo ? <VideoPlayer video={selectedVideo} onVideoSelect={handleSelectVideo} /> : <VideoGrid onVideoSelect={handleSelectVideo} />;
      case 'library':
        return <Library />;
      case 'history':
        return <History />;
      case 'watch_later':
        return <WatchLater />;
      case 'liked_videos':
        return <LikedVideos />;
      case 'your_videos':
        return <YourVideos />;
      case 'shorts':
        return <Shorts />;
      case 'subscriptions':
        return <Subscriptions />;
      case 'home':
      default:
        return <VideoGrid onVideoSelect={handleSelectVideo} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex flex-col">
      <Header toggleSidebar={toggleSidebar} navigateTo={navigateTo} />
      <div className="flex flex-1" style={{ paddingTop: '56px' }}>
        <Sidebar isOpen={isSidebarOpen} currentView={currentView} navigateTo={navigateTo} />
        <main className={`flex-1 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'lg:ml-60' : 'lg:ml-20'}`}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;