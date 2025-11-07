import React from 'react';
import { HomeIcon, ShortsIcon, SubscriptionsIcon, LibraryIcon, HistoryIcon, YourVideosIcon, WatchLaterIcon, LikedVideosIcon } from './Icons';
import { View } from '../App';

interface SidebarProps {
  isOpen: boolean;
  currentView: View;
  navigateTo: (view: View) => void;
}

const SidebarItem: React.FC<{ icon: React.ReactNode; text: string; active?: boolean; isExpanded: boolean; onClick: () => void; }> = ({ icon, text, active = false, isExpanded, onClick }) => {
  if (isExpanded) {
    return (
      <button onClick={onClick} className={`flex items-center rounded-lg p-2.5 px-3 w-full text-left ${active ? 'bg-zinc-800' : 'hover:bg-zinc-800'}`}>
        <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">{icon}</div>
        <span className="ml-6 text-sm font-medium text-zinc-200">{text}</span>
      </button>
    );
  }
  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center rounded-lg py-4 px-1 w-full text-center ${active ? 'bg-zinc-800' : 'hover:bg-zinc-800'}`}>
      <div className="flex-shrink-0">{icon}</div>
      <span className="text-[10px] mt-1.5 font-normal text-zinc-200 leading-tight tracking-wide">{text}</span>
    </button>
  );
};


const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentView, navigateTo }) => {
  const sidebarClasses = `
    fixed top-14 left-0 h-[calc(100vh-56px)] bg-[#0f0f0f] text-white 
    overflow-y-auto transition-all duration-300 ease-in-out z-40
    ${isOpen ? 'w-60' : 'w-20'}
  `;

  const mainNavItems: { id: View; icon: React.ReactNode; text: string }[] = [
    { id: 'home', icon: <HomeIcon />, text: 'Home' },
    { id: 'shorts', icon: <ShortsIcon />, text: 'Shorts' },
    { id: 'subscriptions', icon: <SubscriptionsIcon />, text: 'Subscriptions' },
  ];

  const secondaryNavItems: { id: View; icon: React.ReactNode; text: string }[] = [
    { id: 'library', icon: <LibraryIcon />, text: 'Library' },
    { id: 'history', icon: <HistoryIcon />, text: 'History' },
    { id: 'your_videos', icon: <YourVideosIcon />, text: 'Your Videos' },
    { id: 'watch_later', icon: <WatchLaterIcon />, text: 'Watch Later' },
    { id: 'liked_videos', icon: <LikedVideosIcon />, text: 'Liked videos' },
  ];

  return (
    <nav className={sidebarClasses}>
      <div className={`p-2 ${isOpen ? 'space-y-1' : ''}`}>
        {mainNavItems.map(item => (
            <SidebarItem key={item.id} icon={item.icon} text={item.text} isExpanded={isOpen} active={currentView === item.id} onClick={() => navigateTo(item.id)} />
        ))}
        
        <hr className="border-zinc-700 my-4" />

        {isOpen ? (
            secondaryNavItems.map(item => (
                <SidebarItem key={item.id} icon={item.icon} text={item.text} isExpanded={isOpen} active={currentView === item.id} onClick={() => navigateTo(item.id)} />
            ))
        ) : (
             <SidebarItem icon={<LibraryIcon />} text="Library" isExpanded={isOpen} active={currentView === 'library'} onClick={() => navigateTo('library')} />
        )}
      </div>
    </nav>
  );
};

export default Sidebar;
