import React from 'react';
import { Video } from '../types';
import VideoCard from './VideoCard';

const mockVideos: Video[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `video-${i + 1}`,
  thumbnailUrl: `https://picsum.photos/seed/${i + 1}/480/270`,
  avatarUrl: `https://picsum.photos/seed/avatar-${i + 1}/40/40`,
  title: `Awesome Video Title That is Quite Long Just to Test Text Wrapping ${i + 1}`,
  channelName: `ChannelName ${i + 1}`,
  views: `${Math.floor(Math.random() * 1000)}K views`,
  uploadedAt: `${i + 1} hours ago`,
}));

interface VideoGridProps {
  onVideoSelect: (video: Video) => void;
}

const VideoGrid: React.FC<VideoGridProps> = ({ onVideoSelect }) => {
  return (
    <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-8">
      {mockVideos.map(video => (
        <VideoCard key={video.id} video={video} onVideoSelect={onVideoSelect} />
      ))}
    </div>
  );
};

export default VideoGrid;