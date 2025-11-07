import React from 'react';

export const MenuIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

export const YouTubeLogo: React.FC<{ className?: string }> = ({ className = "h-7" }) => (
    <div className="flex items-center space-x-1">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.582,6.186 C21.325,5.321 20.686,4.682 19.822,4.425 C18.1,4 12,4 12,4 C12,4 5.9,4 4.178,4.425 C3.314,4.682 2.675,5.321 2.418,6.186 C2,7.908 2,12 2,12 C2,12 2,16.092 2.418,17.814 C2.675,18.679 3.314,19.318 4.178,19.575 C5.9,20 12,20 12,20 C12,20 18.1,20 19.822,19.575 C20.686,19.318 21.325,18.679 21.582,17.814 C22,16.092 22,12 22,12 C22,12 22,7.908 21.582,6.186 Z M10,15.464 L10,8.536 L16,12 L10,15.464 Z" />
        </svg>
        <span className="text-white text-xl font-bold tracking-tighter">YouTube</span>
    </div>
);


export const SearchIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

export const MicIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
        <path d="M19 10v1a7 7 0 0 1-14 0v-1h2v1a5 5 0 0 0 10 0v-1z"></path>
        <path d="M12 19a4 4 0 0 1-4-4h2a2 2 0 0 0 4 0h2a4 4 0 0 1-4 4z"></path>
    </svg>
);


export const VideoIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9A2.25 2.25 0 004.5 18.75z" />
  </svg>
);

export const BellIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
  </svg>
);

export const HomeIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z"></path>
    </svg>
);

export const ShortsIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M17.77,10.32l-1.1-5-3.67.67L12,6.67,10.9,1.67,7.23,2.33l1.1,5L12,6.67ZM12,8,8,6.67,7.33,4,4.67,4.5l2,9,2,0L8,11.67,9.33,12,12,8Zm-2,9.33L8.67,18,12,21.33,15.33,18,14,17.33,12,19.33Z"></path>
    </svg>
);

export const SubscriptionsIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M20 8H4V6h16v2zm-2-6H6v2h12V2zM4 10h16v10H4V10zm8 5-5-3v6l5-3z"></path>
    </svg>
);

export const LibraryIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 17.25h8.25" />
  </svg>
);

export const HistoryIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const YourVideosIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M10 8l6 4-6 4V8zm10-6H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H4V4h16v12z"></path>
    </svg>
);

export const WatchLaterIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M14.97 16.95 10 13.87V7h2v5.76l4.03 2.49-1.06 1.7zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"></path>
    </svg>
);

export const LikedVideosIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M23 10a2 2 0 0 0-2-2h-6.32l.96-4.57.03-.32a1.5 1.5 0 0 0-2.12-1.64L12 2.27 6.47 7H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 1.84-2.75l-2.42-6.25A2 2 0 0 0 16.32 10zM3 19V9h3v10zm15.12-8.5-2.43 6.25H8V8.41l5.42-4.52.81.96-.91 4.32a.5.5 0 0 0 .49.59H21a.12.12 0 0 1 .12.12z"></path>
    </svg>
);

export const DotsVerticalIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
  </svg>
);

export const LikeIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23,10h-6.32l0.96-4.57c0.03-0.14,0.03-0.29,0-0.43c-0.05-0.22-0.15-0.42-0.29-0.59L16.23,3.3c-0.19-0.21-0.46-0.33-0.73-0.33 c-0.22,0-0.44,0.07-0.62,0.2L7.41,9H3C2.45,9,2,9.45,2,10v10c0,0.55,0.45,1,1,1h14c0.41,0,0.78-0.25,0.92-0.63l2.42-6.25 C20.94,12.88,21,12.63,21,12.38V12c0-1.1-0.9-2-2-2H23z M5,19V11h2v8H5z"></path>
  </svg>
);

export const DislikeIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M1,14h6.32l-0.96,4.57c-0.03,0.14-0.03,0.29,0,0.43c0.05,0.22,0.15,0.42,0.29,0.59l1.12,1.12 c0.19,0.21,0.46,0.33,0.73,0.33c0.22,0,0.44-0.07,0.62-0.2l7.47-6.01H21c0.55,0,1-0.45,1-1V5c0-0.55-0.45-1-1-1H7 c-0.41,0-0.78,0.25-0.92,0.63L3.66,11.38C3.56,11.62,3.5,11.88,3.5,12.12V12c0,1.1,0.9,2,2,2H1z M19,5v8h-2V5H19z"></path>
  </svg>
);

export const ShareIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M15,5.15L15,3c0-0.55-0.45-1-1-1h-1c-0.55,0-1,0.45-1,1v2.15C6.43,5.57,3,10.65,3,16.5c0,4.69,3.81,8.5,8.5,8.5s8.5-3.81,8.5-8.5 C20,10.65,16.57,5.57,15,5.15z M12,22c-3.31,0-6-2.69-6-6c0-4.14,3.08-7.59,7-8.35V11l5-4l-5-4v3.01c-4.74,0.83-8.21,4.82-8.21,9.49 C2.79,20.08,6.92,24,12,24s9.21-3.92,9.21-8.5c0-3.18-1.92-6.02-4.71-7.44l-0.47-0.24l-0.24,0.47C15.53,8.74,15.26,9,15,9 s-0.53-0.26-0.79-0.53L12.79,7.05L12,6.58V5h1v6l-1.42,1.42L11,13l-2.04-2.04L10.38,9.5L12,11.12V13.5c-2.42,0.44-4.2,2.44-4.2,4.8 c0,2.65,2.15,4.8,4.8,4.8s4.8-2.15,4.8-4.8c0-0.15-0.01-0.3-0.02-0.45l-0.34-1.35H15v-1.5h1.28l0.34,1.35 C16.99,14.7,17,14.85,17,15C17,18.31,14.31,21,11,21s-6-2.69-6-6c0-2.36,1.78-4.36,4.2-4.8V11l1.42-1.42L11.21,9L12,8.21 l1.21,1.21L14,10.21l-1.58,1.58L11,13.21l1.42,1.42l0.71-0.71l0.71,0.71L12.41,16.12L11,17.54l-1.42-1.42L8.17,14.71L9.59,13.29 l1.42,1.42L12,15.12l0.71-0.71l0.71,0.71l-1.42,1.42L11,17.24l-1.42-1.42L8.17,14.41L9.59,13l1.42,1.42L12,15.83l0.71-0.71l0.71,0.71 l-1.42,1.42L11,18.66l-1.42-1.42L8.17,15.83L9.59,14.41l1.42,1.42L12,17.24l0.71-0.71l0.71,0.71l-1.42,1.42L11,19.08l-1.42-1.42 l-1.41,1.41L9.59,17.66l1.42-1.42L12,15.54l0.71,0.71l0.71-0.71l-1.42-1.42L11,13.41l-1.42,1.42L8.17,13.41L9.59,12l1.42,1.42 L12,14.83l0.71-0.71l0.71,0.71l-1.42,1.42L11,16.95l-1.42-1.42L8.17,14.12L9.59,12.71l1.42,1.42L12,15.54l0.71-0.71l0.71,0.71 l-1.42,1.42L11,18.36l-1.42-1.42L8.17,15.54L9.59,14.12l1.42,1.42L12,16.95l0.71-0.71l0.71,0.71l-1.42,1.42L11,19.78 l-1.42-1.42L8.17,16.95L9.59,15.54l1.42,1.42L12,18.36z"></path>
  </svg>
);

export const DownloadIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"></path>
    </svg>
);

export const UserIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const SettingsIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-1.226.554-.22 1.196-.023 1.622.348l2.544 2.543a.75.75 0 01.031 1.03l-4.5 5.25a.75.75 0 01-1.08.03L5.34 8.66a.75.75 0 01.03-1.03l2.543-2.544c.427-.427 1.068-.568 1.622-.348.55.219 1.02.684 1.11 1.226zM15.15 10.85a.75.75 0 01.217 1.03l-4.5 5.25a.75.75 0 01-1.08.03L5.34 13.66a.75.75 0 01.03-1.03l4.5-5.25a.75.75 0 011.08-.03l3.443 3.996a.75.75 0 01.217 1.03z" />
  </svg>
);

export const LanguageIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C13.18 7.063 14.25 7.5 15.5 7.5c2.12 0 3.84-1.63 3.84-3.667 0-.6-.1-1.15-.28-1.666M12 3c-2.12 0-3.84 1.63-3.84 3.667 0 .6.1 1.15.28 1.666" />
  </svg>
);

export const ChevronRightIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

export const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);