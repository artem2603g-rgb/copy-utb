import React, { useState, useEffect, useRef } from 'react';
import { MenuIcon, YouTubeLogo, SearchIcon, MicIcon, VideoIcon, BellIcon, UserIcon, SettingsIcon, LanguageIcon, ChevronRightIcon, ArrowLeftIcon } from './Icons';
import { View } from '../App';

interface HeaderProps {
  toggleSidebar: () => void;
  navigateTo: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, navigateTo }) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
        setShowLanguageMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileMenuRef]);

  const ProfileMenuItem: React.FC<{icon: React.ReactNode, text: string, onClick?: () => void, hasMore?: boolean}> = ({ icon, text, onClick, hasMore }) => (
    <button onClick={onClick} className="flex items-center w-full px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-700">
        {icon}
        <span className="ml-4 flex-1 text-left">{text}</span>
        {hasMore && <ChevronRightIcon />}
    </button>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-2 bg-[#0f0f0f] h-14">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        <button onClick={toggleSidebar} className="p-2 rounded-full hover:bg-zinc-800">
          <MenuIcon className="h-6 w-6 text-white" />
        </button>
        <div className="cursor-pointer" onClick={() => navigateTo('home')}>
            <YouTubeLogo />
        </div>
      </div>

      {/* Center Section */}
      <div className="flex flex-1 max-w-2xl mx-4">
        <div className="flex w-full">
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-[#121212] border border-zinc-700 rounded-l-full px-4 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
          <button className="bg-zinc-800 border border-zinc-700 border-l-0 px-6 py-2 rounded-r-full hover:bg-zinc-700">
            <SearchIcon className="h-5 w-5 text-white" />
          </button>
        </div>
        <button className="ml-4 p-3 rounded-full bg-zinc-800 hover:bg-zinc-700 flex-shrink-0">
            <MicIcon className="h-5 w-5 text-white"/>
        </button>
      </div>
      
      {/* Right Section */}
      <div className="flex items-center space-x-2">
        <button className="p-2 rounded-full hover:bg-zinc-800">
          <VideoIcon className="h-6 w-6 text-white" />
        </button>
        <button className="p-2 rounded-full hover:bg-zinc-800">
          <BellIcon className="h-6 w-6 text-white" />
        </button>
        <div className="relative" ref={profileMenuRef}>
            <img
            src="https://picsum.photos/40/40"
            alt="User Avatar"
            className="h-8 w-8 rounded-full cursor-pointer"
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            />
            {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-[#282828] rounded-xl shadow-lg py-2 z-50 border border-zinc-700">
                    {showLanguageMenu ? (
                        <>
                            <div className="flex items-center p-2">
                                <button onClick={() => setShowLanguageMenu(false)} className="p-2 rounded-full hover:bg-zinc-700"><ArrowLeftIcon className="h-5 w-5"/></button>
                                <span className="font-semibold text-white ml-2">Language</span>
                            </div>
                            <hr className="border-zinc-700 my-1" />
                            <a href="#" className="block px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-700 bg-zinc-700">English (US)</a>
                            <a href="#" className="block px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-700">Русский</a>
                            <a href="#" className="block px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-700">Español</a>
                        </>
                    ) : (
                        <>
                            <div className="flex items-center px-4 py-2">
                                <img src="https://picsum.photos/40/40" alt="User Avatar" className="h-10 w-10 rounded-full" />
                                <div className="ml-3">
                                    <p className="text-white font-semibold">User Name</p>
                                    <p className="text-zinc-400 text-sm">@username</p>
                                </div>
                            </div>
                            <hr className="border-zinc-700 my-2" />
                            <ProfileMenuItem icon={<UserIcon className="w-5 h-5"/>} text="Your channel" />
                            <ProfileMenuItem icon={<SettingsIcon className="w-5 h-5"/>} text="Settings" />
                            <ProfileMenuItem icon={<LanguageIcon className="w-5 h-5"/>} text="Language: English" hasMore onClick={() => setShowLanguageMenu(true)}/>
                        </>
                    )}
                </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;